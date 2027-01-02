/* ALGOVERSE — dữ liệu 8 miền/100 nút sâu trọn vẹn */
window.ALG_DATA = {
 "domains": [
  {
   "color": "#0e9f6e",
   "desc": "Bài toán, bước đi, rẽ nhánh, vòng lặp, biến, hàm, gỡ lỗi, biến dồn, tổng tiền tố, cửa sổ trượt và máy trạng thái: bộ khung tư duy để giải mọi bài toán, từ bài tư duy đến code thi Tin học trẻ.",
   "id": 1,
   "name": "Tư duy thuật toán",
   "nodes": [
    {
     "code": "1.1",
     "exercises": [
      {
       "hint": "Chỉ một phép nhân: số lượng × đơn giá.",
       "level": "Dễ",
       "task": "Viết các bước tính tiền mua 5 quyển vở giá 6 000 đồng, rồi viết chương trình Python in kết quả."
      },
      {
       "hint": "Dùng lại cách làm bài mẫu, thêm bước thứ ba cho cục tẩy.",
       "level": "Trung bình",
       "task": "Mua 4 quyển vở giá 7 000 đồng, 3 cây bút giá 5 000 đồng và 2 cục tẩy giá 3 000 đồng. Viết thuật toán và chương trình tính tổng tiền."
      },
      {
       "hint": "So sánh với bảng từng bước: số lượng của món nào được nhân với đơn giá của món nào?",
       "level": "Nâng cao",
       "task": "Một bạn tính tiền bài mẫu như sau: (3 + 2) × (7 000 + 5 000) = 60 000. Chỉ ra bạn sai ở bước nào và giải thích vì sao."
      },
      {
       "hint": "Đặt tong = 0, lặp qua từng món và cộng so_luong × don_gia vào tổng (kiến thức nút 1.3 và 1.4).",
       "level": "Chuyên sâu",
       "task": "Viết chương trình nhận danh sách các món (số lượng, đơn giá) bất kì và tính tổng tiền bằng vòng lặp, không viết riêng từng món."
      }
     ],
     "goal": "Hiểu thuật toán là một dãy bước rõ ràng, đúng thứ tự, có điểm bắt đầu và điểm kết thúc, biến dữ liệu vào thành kết quả ra.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.2",
      "1.3",
      "1.6"
     ],
     "misconception": {
      "right": "Thuật toán gồm nhiều bước nối tiếp nhau: nhận dữ liệu vào, xử lí theo thứ tự, rồi đưa kết quả ra. Công thức chỉ là một bước trong dãy bước đó.",
      "wrong": "Thuật toán là công thức toán duy nhất, viết một phép tính là xong."
     },
     "model": "stepsOrder",
     "predict": {
      "answer": 1,
      "explain": "Mỗi món có đơn giá riêng nên phải nhân số lượng với đúng đơn giá của món đó trước, sau đó mới cộng hai thành tiền.",
      "options": [
       "Cộng 3 + 2 rồi nhân với 7 000",
       "Nhân tiền từng món: 3 × 7 000 và 2 × 5 000",
       "In hóa đơn trước rồi tính sau"
      ],
      "q": "Muốn tính tiền 3 quyển vở giá 7 000 đồng và 2 cây bút giá 5 000 đồng, bước nào phải làm trước khi cộng tổng?"
     },
     "sample": {
      "formula": "tong = so_vo × gia_vo + so_but × gia_but = 3 × 7 000 + 2 × 5 000 = 31 000 (đồng). Nhân trước, cộng sau vì mỗi phép nhân gắn số lượng với đúng đơn giá của món đó.",
      "frames": [
       {
        "caption": "Bốn dữ kiện ban đầu: số lượng và đơn giá của từng món.",
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "3 vở",
         "7 000 đ/vở",
         "2 bút",
         "5 000 đ/bút"
        ],
        "label": "Hình A — Dữ liệu vào",
        "type": "chips"
       },
       {
        "caption": "Bước 1: tiền vở = 3 × 7 000 = 21 000 đồng. Tiền bút chưa tính.",
        "hi": [
         0
        ],
        "items": [
         21000,
         0
        ],
        "label": "Hình B — Tính tiền vở",
        "labels": [
         "vở",
         "bút"
        ],
        "type": "bars"
       },
       {
        "caption": "Bước 2: tiền bút = 2 × 5 000 = 10 000 đồng.",
        "hi": [
         1
        ],
        "items": [
         21000,
         10000
        ],
        "label": "Hình C — Tính tiền bút",
        "labels": [
         "vở",
         "bút"
        ],
        "type": "bars"
       },
       {
        "caption": "Bước 3: cộng hai thành tiền được 31 000 đồng rồi in kết quả.",
        "hi": [
         2
        ],
        "items": [
         21000,
         10000,
         31000
        ],
        "label": "Hình Z — Tổng tiền",
        "labels": [
         "vở",
         "bút",
         "tổng"
        ],
        "type": "bars"
       }
      ],
      "input": "so_vo = 3, gia_vo = 7000, so_but = 2, gia_but = 5000",
      "output": "31000",
      "problem": "Mua 3 quyển vở, mỗi quyển 7 000 đồng và 2 cây bút, mỗi cây 5 000 đồng. Tính tổng số tiền phải trả.",
      "proof": "Kiểm tra bằng cách cộng từng món: vở hết 7 000 + 7 000 + 7 000 = 21 000 đồng; bút hết 5 000 + 5 000 = 10 000 đồng. Tổng 21 000 + 10 000 = 31 000 đồng, khớp với công thức. Nếu cộng số lượng trước (3 + 2 = 5) rồi nhân một đơn giá thì mất thông tin hai đơn giá khác nhau nên sai.",
      "pseudo": "ĐỌC so_vo, gia_vo, so_but, gia_but\ntien_vo ← so_vo × gia_vo\ntien_but ← so_but × gia_but\ntong ← tien_vo + tien_but\nIN tong",
      "python": "so_vo = 3\ngia_vo = 7000\nso_but = 2\ngia_but = 5000\ntien_vo = so_vo * gia_vo\ntien_but = so_but * gia_but\ntong = tien_vo + tien_but\nprint(tong)",
      "scratch": "Khi bấm cờ xanh → đặt [so_vo] thành (3) → đặt [gia_vo] thành (7000) → đặt [so_but] thành (2) → đặt [gia_but] thành (5000) → đặt [tien_vo] thành ((so_vo) * (gia_vo)) → đặt [tien_but] thành ((so_but) * (gia_but)) → đặt [tong] thành ((tien_vo) + (tien_but)) → nói (tong) trong 2 giây.",
      "table": {
       "head": [
        "Bước",
        "Việc làm",
        "Giá trị thu được"
       ],
       "rows": [
        [
         "1",
         "tien_vo = 3 × 7000",
         "21000"
        ],
        [
         "2",
         "tien_but = 2 × 5000",
         "10000"
        ],
        [
         "3",
         "tong = 21000 + 10000",
         "31000"
        ],
        [
         "4",
         "In tong",
         "31000"
        ]
       ]
      },
      "variant": "Thêm món thứ ba: mua thêm 4 cục tẩy giá 3 000 đồng. Chỉ cần thêm một bước nhân và cộng vào tổng: 31 000 + 4 × 3 000 = 43 000 đồng. Thuật toán giữ nguyên cấu trúc, chỉ dài thêm một bước."
     },
     "scenario": "Em vào hiệu sách mua vở và bút. Máy tính tiền không đoán mò: nó đọc số lượng, đọc đơn giá, nhân từng món, cộng lại rồi mới in hóa đơn. Đổi thứ tự các bước, kết quả có thể sai hoặc không tính được.",
     "slug": "bai-toan-va-buoc-di",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A yêu cầu đọc đề, xác định dữ liệu vào/ra và viết các bước xử lí theo đúng thứ tự bằng Python."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, chương trình cũng là dãy khối lệnh xếp đúng thứ tự từ trên xuống dưới."
      }
     ],
     "title": "Bài toán và bước đi"
    },
    {
     "code": "1.2",
     "exercises": [
      {
       "hint": "Số chẵn chia hết cho 2: dùng phép chia lấy dư so % 2 == 0.",
       "level": "Dễ",
       "task": "Viết chương trình kiểm tra một số có phải số chẵn hay không và in kết quả."
      },
      {
       "hint": "Chèn điều kiện mới đúng vị trí trong dãy ngưỡng giảm dần.",
       "level": "Trung bình",
       "task": "Viết chương trình xếp loại theo bài mẫu nhưng thêm mức Xuất sắc (≥ 9,5) và Cần cố gắng (< 5). Thử với các điểm 9,7; 9; 7; 5,5; 4."
      },
      {
       "hint": "Thử điểm 9 và lần theo từng điều kiện như bảng trong bài mẫu.",
       "level": "Nâng cao",
       "task": "Một bạn viết điều kiện theo thứ tự ≥ 6,5 trước, ≥ 8 sau. Tìm một điểm làm chương trình của bạn cho kết quả sai và giải thích."
      },
      {
       "hint": "So sánh từng cặp; chia trường hợp theo số nào lớn hơn hoặc bằng các số còn lại.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình nhận ba số và in số lớn nhất mà không dùng hàm max, chỉ dùng điều kiện rẽ nhánh. Chứng minh chương trình đúng với mọi trường hợp, kể cả khi có hai số bằng nhau."
      }
     ],
     "goal": "Dùng điều kiện đúng/sai để chương trình chọn một trong các hướng đi khác nhau, và hiểu thứ tự kiểm tra điều kiện quyết định kết quả.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.1",
      "1.3",
      "1.6"
     ],
     "misconception": {
      "right": "Nếu kiểm tra điểm ≥ 6,5 trước, học sinh 9 điểm sẽ bị xếp Khá ngay và không bao giờ tới được nhánh Giỏi. Điều kiện chặt hơn (ngưỡng cao hơn) phải kiểm tra trước.",
      "wrong": "Thứ tự các điều kiện không quan trọng, viết điều kiện nào trước cũng ra kết quả như nhau."
     },
     "model": "branch",
     "predict": {
      "answer": 0,
      "explain": "Trong cấu trúc nếu – nếu không thì, chỉ một nhánh được chạy: nhánh đầu tiên có điều kiện đúng. Điểm 9 thỏa điều kiện ≥ 8 nên kết quả là Giỏi.",
      "options": [
       "Giỏi, vì điều kiện đầu tiên đã đúng nên chương trình dừng rẽ nhánh tại đó",
       "Khá, vì 9 cũng lớn hơn 6,5",
       "Cả Giỏi và Khá cùng lúc"
      ],
      "q": "Điểm là 9. Chương trình kiểm tra lần lượt: nếu điểm ≥ 8 thì Giỏi; nếu không, nếu điểm ≥ 6,5 thì Khá; còn lại Đạt. Kết quả là gì?"
     },
     "sample": {
      "formula": "Xếp loại theo khoảng: [8; 10] → Giỏi, [6,5; 8) → Khá, [0; 6,5) → Đạt. Ba khoảng rời nhau và phủ kín thang điểm 0–10 nên mỗi điểm thuộc đúng một loại.",
      "frames": [
       {
        "caption": "Dữ liệu vào duy nhất là điểm số 9.",
        "hi": [
         0
        ],
        "items": [
         "điểm = 9"
        ],
        "label": "Hình A — Điểm vào",
        "type": "chips"
       },
       {
        "activeEdges": [
         [
          "d",
          "y"
         ]
        ],
        "caption": "Điều kiện đầu tiên đúng, chương trình đi vào nhánh Giỏi.",
        "edges": [
         [
          "d",
          "y",
          "đúng"
         ],
         [
          "d",
          "n",
          "sai"
         ]
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         "9 ≥ 8 ?",
         "ĐÚNG",
         "Giỏi"
        ],
        "label": "Hình B — Hỏi câu thứ nhất",
        "nodes": [
         {
          "id": "d",
          "kind": "decision",
          "label": "9 ≥ 8 ?",
          "x": 290,
          "y": 55
         },
         {
          "id": "y",
          "label": "ĐÚNG → Giỏi",
          "x": 170,
          "y": 180
         },
         {
          "id": "n",
          "label": "SAI → hỏi tiếp",
          "x": 430,
          "y": 180
         }
        ],
        "type": "flow",
        "viewBox": "0 0 580 250"
       },
       {
        "activeEdges": [
         [
          "d1",
          "g"
         ]
        ],
        "caption": "Đã chọn một nhánh thì các điều kiện phía sau không được kiểm tra nữa.",
        "dim": [
         2,
         3,
         4
        ],
        "edges": [
         [
          "d1",
          "g",
          "đúng"
         ],
         [
          "d1",
          "d2",
          "sai"
         ],
         [
          "d2",
          "k",
          "đúng"
         ],
         [
          "d2",
          "dat",
          "sai"
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "9 ≥ 6,5 ?",
         "không hỏi nữa",
         "Đạt: không tới"
        ],
        "label": "Hình C — Các nhánh còn lại bị bỏ qua",
        "nodes": [
         {
          "id": "d1",
          "kind": "decision",
          "label": "9 ≥ 8 ?",
          "x": 290,
          "y": 50
         },
         {
          "id": "g",
          "label": "Giỏi",
          "x": 155,
          "y": 165
         },
         {
          "id": "d2",
          "kind": "decision",
          "label": "9 ≥ 6,5 ? không hỏi",
          "x": 435,
          "y": 165
         },
         {
          "id": "k",
          "label": "Khá",
          "x": 360,
          "y": 275
         },
         {
          "id": "dat",
          "label": "Đạt",
          "x": 520,
          "y": 275
         }
        ],
        "type": "flow",
        "viewBox": "0 0 600 330"
       },
       {
        "caption": "In xếp loại: Giỏi.",
        "hi": [
         0
        ],
        "items": [
         "Giỏi"
        ],
        "label": "Hình Z — Kết quả",
        "type": "chips"
       }
      ],
      "input": "điểm = 9",
      "output": "Giỏi",
      "problem": "Cho điểm số của một học sinh. Xếp loại: điểm ≥ 8 là Giỏi; 6,5 ≤ điểm < 8 là Khá; điểm < 6,5 là Đạt. Với điểm 9, in xếp loại.",
      "proof": "Vì các khoảng không chồng lấp và không để hở, mọi điểm hợp lệ có đúng một xếp loại. Kiểm tra ngưỡng từ cao xuống thấp bảo đảm điểm 9 rơi vào khoảng đầu tiên [8; 10]. Nếu đảo thứ tự, điểm 9 thỏa điều kiện ≥ 6,5 trước nên bị xếp Khá, trái với quy định — vậy thứ tự kiểm tra là một phần của thuật toán.",
      "pseudo": "ĐỌC điểm\nNẾU điểm ≥ 8 THÌ\n    IN \"Giỏi\"\nNẾU KHÔNG, NẾU điểm ≥ 6,5 THÌ\n    IN \"Khá\"\nCÒN LẠI\n    IN \"Đạt\"",
      "python": "điểm = 9\nif điểm >= 8:\n    print(\"Giỏi\")\nelif điểm >= 6.5:\n    print(\"Khá\")\nelse:\n    print(\"Đạt\")",
      "scratch": "Khi bấm cờ xanh → đặt [điểm] thành (9) → nếu <(điểm) > (7,9)> thì nói (Giỏi) nếu không thì: nếu <(điểm) > (6,4)> thì nói (Khá) nếu không thì nói (Đạt). (Scratch không có khối ≥ nên dùng > 7,9 tương đương ≥ 8 với điểm một chữ số thập phân.)",
      "table": {
       "head": [
        "Điểm",
        "9 ≥ 8? (theo từng trường hợp)",
        "Kết quả"
       ],
       "rows": [
        [
         "9",
         "9 ≥ 8 đúng",
         "Giỏi"
        ],
        [
         "7",
         "7 ≥ 8 sai; 7 ≥ 6,5 đúng",
         "Khá"
        ],
        [
         "5",
         "5 ≥ 8 sai; 5 ≥ 6,5 sai",
         "Đạt"
        ],
        [
         "8",
         "8 ≥ 8 đúng (bằng ngưỡng vẫn tính)",
         "Giỏi"
        ],
        [
         "6,5",
         "6,5 ≥ 8 sai; 6,5 ≥ 6,5 đúng",
         "Khá"
        ]
       ]
      },
      "variant": "Thêm mức Xuất sắc cho điểm ≥ 9,5: chèn điều kiện mới lên trước điều kiện ≥ 8. Điểm 9 khi đó không đạt 9,5 nên rơi xuống nhánh Giỏi như cũ."
     },
     "scenario": "Cô giáo xếp loại học tập theo điểm: từ 8 trở lên là Giỏi, từ 6,5 trở lên là Khá, còn lại là Đạt. Máy tính làm đúng như vậy bằng các câu hỏi đúng/sai xếp theo thứ tự từ cao xuống thấp.",
     "slug": "dieu-kien-re-nhanh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bài bảng A thường có điều kiện phân loại, so sánh và chọn đáp án theo ngưỡng bằng if/elif/else."
      },
      {
       "bang": "M1",
       "why": "Rẽ nhánh rèn tư duy logic đúng/sai và chia trường hợp, nền của chứng minh theo trường hợp trong toán."
      },
      {
       "bang": "D1",
       "why": "Scratch dùng khối 'nếu ... thì ... nếu không thì' để nhân vật phản ứng khác nhau theo tình huống trong trò chơi."
      }
     ],
     "title": "Điều kiện rẽ nhánh"
    },
    {
     "code": "1.3",
     "exercises": [
      {
       "hint": "Đặt tong = 0, lặp i từ 1 tới 10, mỗi lượt tong = tong + i.",
       "level": "Dễ",
       "task": "Dùng vòng lặp tính tổng 1 + 2 + 3 + ... + 10 và in kết quả."
      },
      {
       "hint": "Đếm số hạng trước: dãy có 8 số, số cuối a = 128 nên đáp án phải là 255.",
       "level": "Trung bình",
       "task": "Tính tổng 1 + 2 + 4 + ... + 128 bằng vòng lặp, rồi kiểm tra lại bằng công thức 2a − 1 với a là số cuối."
      },
      {
       "hint": "Đặt S là tổng cần tìm; xét 3S − S = 2S, các số ở giữa triệt tiêu, còn lại 2187 − 1.",
       "level": "Nâng cao",
       "task": "Không chạy máy, hãy tính 1 + 3 + 9 + 27 + ... + 729 bằng cách nhân tổng với 3 rồi trừ đi, giống cách chứng minh 2S − S trong bài mẫu."
      },
      {
       "hint": "Dùng while tổng <= 1000000; mỗi lượt số hạng gấp đôi nên tổng tăng nhanh và chắc chắn vượt ngưỡng sau hữu hạn bước (20 số hạng đầu cho tổng 2^20 − 1 = 1 048 575).",
       "level": "Chuyên sâu",
       "task": "Viết chương trình tính 1 + 2 + 4 + ... tới khi tổng vượt quá 1 000 000, in số hạng cuối và tổng. Giải thích vì sao vòng lặp chắc chắn dừng."
      }
     ],
     "goal": "Dùng vòng lặp để lặp lại một việc nhiều lần với quy luật rõ ràng, biết biến đếm và điều kiện dừng, và khám phá sức mạnh của dãy gấp đôi.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.1",
      "1.4",
      "1.5"
     ],
     "misconception": {
      "right": "n là số lượng số hạng (ở đây có 10 số: 1, 2, 4, ..., 512) nên S = 2^10 − 1 = 1023. Nếu gọi a là số cuối (a = 512) thì công thức viết theo a là S = 2a − 1 = 2 × 512 − 1 = 1023. Hai công thức cho cùng kết quả vì a = 2^(n−1).",
      "wrong": "Trong công thức S = 2^n − 1, n là số cuối cùng của dãy (512)."
     },
     "model": "loopGeo",
     "predict": {
      "answer": 1,
      "explain": "Tổng thiếu đúng 1 nữa là tròn 1024 (khối gấp đôi tiếp theo), nên S = 1024 − 1 = 1023.",
      "options": [
       "1024",
       "1023",
       "1536"
      ],
      "q": "Tổng S = 1 + 2 + 4 + 8 + ... + 512 bằng bao nhiêu?"
     },
     "sample": {
      "formula": "S = 1 + 2 + 4 + ... + 512 = 1023. Hai cách viết: theo số cuối a = 512 thì S = 2a − 1 = 2 × 512 − 1 = 1023; theo số lượng số hạng n = 10 thì S = 2^n − 1 = 2^10 − 1 = 1024 − 1 = 1023.",
      "frames": [
       {
        "caption": "Mười khối, khối sau gấp đôi khối trước; khối lớn nhất là 512.",
        "hi": [
         9
        ],
        "items": [
         1,
         2,
         4,
         8,
         16,
         32,
         64,
         128,
         256,
         512
        ],
        "label": "Hình A — Các khối gấp đôi",
        "type": "blocks"
       },
       {
        "caption": "Cộng dồn từng khối: tổng luôn kém khối tiếp theo đúng 1 (3 kém 4, 7 kém 8, 15 kém 16, 31 kém 32).",
        "hi": [
         3
        ],
        "items": [
         "1+2=3",
         "3+4=7",
         "7+8=15",
         "15+16=31"
        ],
        "label": "Hình B — Xếp chồng lấp đầy dần",
        "type": "blocks"
       },
       {
        "caption": "Sau khi cộng tới 256, tổng là 511; cộng thêm 512 được 1023 — vẫn thiếu 1 để thành 1024.",
        "hi": [
         2
        ],
        "items": [
         511,
         512,
         "còn thiếu 1"
        ],
        "label": "Hình C — Gần đầy khối 1024",
        "type": "blocks"
       },
       {
        "caption": "Toàn bộ tổng 1023 cộng thêm đúng 1 sẽ lấp đầy khối 1024, tức gấp đôi khối cuối 512.",
        "hi": [
         0,
         1
        ],
        "items": [
         1023,
         1,
         1024
        ],
        "label": "Hình Z — Thiếu 1 thành 1024",
        "type": "blocks"
       }
      ],
      "input": "Dãy 10 số: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512",
      "output": "1023",
      "problem": "Tính tổng S = 1 + 2 + 4 + 8 + 16 + 32 + 64 + 128 + 256 + 512, trong đó mỗi số gấp đôi số đứng trước.",
      "proof": "Nhân đôi tổng: 2S = 2 + 4 + 8 + ... + 512 + 1024. Lấy 2S trừ S, các số ở giữa (2, 4, ..., 512) xuất hiện ở cả hai dòng nên triệt tiêu hết, chỉ còn lại 2S − S = 1024 − 1, tức S = 1023. Cách nhìn khối lấp đầy cho cùng kết luận: tổng luôn thiếu 1 để bằng khối gấp đôi tiếp theo.",
      "pseudo": "S ← 0\nso ← 1\nLẶP 10 LẦN:\n    S ← S + so\n    so ← so × 2\nIN S",
      "python": "S = 0\nso = 1\nfor i in range(10):\n    S = S + so\n    so = so * 2\nprint(S)",
      "scratch": "Khi bấm cờ xanh → đặt [S] thành (0) → đặt [so] thành (1) → lặp lại (10) lần: đặt [S] thành ((S) + (so)); đặt [so] thành ((so) * (2)) → hết lặp → nói (S) trong 2 giây.",
      "table": {
       "head": [
        "Lượt lặp",
        "Số cộng thêm",
        "Tổng S sau lượt"
       ],
       "rows": [
        [
         "1",
         "1",
         "1"
        ],
        [
         "2",
         "2",
         "3"
        ],
        [
         "3",
         "4",
         "7"
        ],
        [
         "4",
         "8",
         "15"
        ],
        [
         "5",
         "16",
         "31"
        ],
        [
         "6",
         "32",
         "63"
        ],
        [
         "7",
         "64",
         "127"
        ],
        [
         "8",
         "128",
         "255"
        ],
        [
         "9",
         "256",
         "511"
        ],
        [
         "10",
         "512",
         "1023"
        ]
       ]
      },
      "variant": "Kéo dài dãy thêm một số nữa: S' = 1 + 2 + ... + 512 + 1024 = 2 × 1024 − 1 = 2047, cũng bằng 2^11 − 1 vì lúc này có 11 số hạng. Chỉ cần đổi số lần lặp từ 10 thành 11."
     },
     "scenario": "Ngày đầu em để dành 1 nghìn đồng, mỗi ngày sau gấp đôi ngày trước: 1, 2, 4, 8, ... Chỉ sau 10 ngày, số tiền để dành đã hơn một triệu đồng. Vòng lặp giúp máy cộng dồn từng ngày mà không cần viết 10 phép cộng riêng lẻ.",
     "slug": "vong-lap",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp for/while cộng dồn và nhân dồn là dạng bài cốt lõi của bảng A."
      },
      {
       "bang": "M1",
       "why": "Chứng minh 2S − S và phân biệt 2a − 1 với 2^n − 1 là tư duy toán – logic và chứng minh của bảng M1."
      },
      {
       "bang": "D1",
       "why": "Khối 'lặp lại' trong Scratch giúp nhân vật di chuyển, vẽ hình và đếm điểm trong trò chơi."
      }
     ],
     "title": "Vòng lặp"
    },
    {
     "code": "1.4",
     "exercises": [
      {
       "hint": "Mỗi lệnh dùng giá trị hiện tại của x: 5 → 6 → 12.",
       "level": "Dễ",
       "task": "Cho x = 5. Chạy lần lượt x = x + 1 rồi x = x * 2. x cuối cùng bằng bao nhiêu? Viết chương trình kiểm tra."
      },
      {
       "hint": "Áp dụng đúng ba bước của bài mẫu.",
       "level": "Trung bình",
       "task": "Hoán đổi giá trị của hai biến p = 12 và q = 20 bằng biến tạm, in kết quả trước và sau khi hoán đổi."
      },
      {
       "hint": "Dùng chính a = 7, b = 3 và bảng theo dõi từng lệnh.",
       "level": "Nâng cao",
       "task": "Một bạn hoán đổi bằng hai lệnh a = b; b = a và khẳng định đúng. Đưa ra một ví dụ số chứng tỏ bạn sai, và giải thích giá trị nào bị mất ở lệnh nào."
      },
      {
       "hint": "Cất a vào tam trước, rồi chép ngược chiều vòng: a nhận c, c nhận b, b nhận tam.",
       "level": "Chuyên sâu",
       "task": "Hoán đổi vòng tròn ba biến a = 1, b = 2, c = 3 thành a = 3, b = 1, c = 2 chỉ với một biến tạm. Viết chương trình và bảng theo dõi từng lệnh để chứng minh đúng."
      }
     ],
     "goal": "Hiểu biến là ô nhớ có tên chứa một giá trị tại một thời điểm; gán giá trị mới sẽ ghi đè giá trị cũ, nên cần biến tạm khi muốn giữ lại giá trị sắp bị ghi đè.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.1",
      "1.3",
      "1.6"
     ],
     "misconception": {
      "right": "Trong chương trình, a = b là lệnh gán: lấy giá trị hiện tại của b chép vào ô nhớ a, xóa giá trị cũ của a. Muốn hoán đổi phải cất giá trị cũ vào biến tạm trước khi ghi đè.",
      "wrong": "Dấu = trong chương trình nghĩa là hai vế bằng nhau như trong toán, nên a = b và b = a là hoán đổi."
     },
     "model": "swapVar",
     "predict": {
      "answer": 1,
      "explain": "Lệnh a = b ghi đè a thành 3, giá trị 7 biến mất. Sau đó b = a lấy giá trị mới của a là 3 nên cả hai đều bằng 3.",
      "options": [
       "a = 3, b = 7 (đã hoán đổi)",
       "a = 3, b = 3 (giá trị 7 bị mất)",
       "a = 7, b = 7"
      ],
      "q": "a = 7, b = 3. Chạy hai lệnh a = b rồi b = a. Cuối cùng a và b bằng bao nhiêu?"
     },
     "sample": {
      "formula": "Hoán đổi ba bước: tam = a; a = b; b = tam. Sau ba bước, a chứa giá trị cũ của b và b chứa giá trị cũ của a; tổng a + b không đổi (7 + 3 = 3 + 7 = 10).",
      "frames": [
       {
        "caption": "Ô a chứa 7, ô b chứa 3, ô tạm đang trống.",
        "hi": [
         0,
         1
        ],
        "items": [
         "a = 7",
         "b = 3",
         "tam = trống"
        ],
        "label": "Hình A — Hai ô nhớ ban đầu",
        "type": "chips"
       },
       {
        "caption": "tam = a: chép 7 sang ô tạm để giữ lại trước khi a bị ghi đè.",
        "hi": [
         2
        ],
        "items": [
         "a = 7",
         "b = 3",
         "tam = 7"
        ],
        "label": "Hình B — Cất a vào ô tạm",
        "type": "chips"
       },
       {
        "caption": "a = b: a nhận 3. Giá trị 7 vẫn an toàn trong ô tạm.",
        "hi": [
         0
        ],
        "items": [
         "a = 3",
         "b = 3",
         "tam = 7"
        ],
        "label": "Hình C — Chép b sang a",
        "type": "chips"
       },
       {
        "caption": "b = tam: b nhận 7. Hoán đổi hoàn tất: a = 3, b = 7.",
        "hi": [
         0,
         1
        ],
        "items": [
         "a = 3",
         "b = 7",
         "tam = 7"
        ],
        "label": "Hình Z — Trả giá trị tạm về b",
        "type": "chips"
       }
      ],
      "input": "a = 7, b = 3",
      "output": "a = 3, b = 7",
      "problem": "Cho a = 7 và b = 3. Hoán đổi giá trị của a và b bằng một biến tạm, rồi in a và b.",
      "proof": "Lần theo từng lệnh: ban đầu (a, b) = (7, 3). Sau tam = a, tam = 7. Sau a = b, a = 3 trong khi 7 vẫn còn ở tam. Sau b = tam, b = 7. Không giá trị nào bị mất vì mỗi giá trị đều được chép đi trước khi ô chứa nó bị ghi đè — đó là lí do biến tạm là bắt buộc.",
      "pseudo": "a ← 7\nb ← 3\ntam ← a\na ← b\nb ← tam\nIN a, b",
      "python": "a = 7\nb = 3\ntam = a\na = b\nb = tam\nprint(f\"a = {a}, b = {b}\")",
      "scratch": "Khi bấm cờ xanh → đặt [a] thành (7) → đặt [b] thành (3) → đặt [tam] thành (a) → đặt [a] thành (b) → đặt [b] thành (tam) → nói (kết hợp (kết hợp (a = ) (a)) (kết hợp (, b = ) (b))) trong 2 giây.",
      "table": {
       "head": [
        "Lệnh vừa chạy",
        "a",
        "b",
        "tam"
       ],
       "rows": [
        [
         "(ban đầu)",
         "7",
         "3",
         "trống"
        ],
        [
         "tam = a",
         "7",
         "3",
         "7"
        ],
        [
         "a = b",
         "3",
         "3",
         "7"
        ],
        [
         "b = tam",
         "3",
         "7",
         "7"
        ]
       ]
      },
      "variant": "Hoán đổi ba biến vòng tròn a → b → c → a vẫn chỉ cần một biến tạm: tam = a; a = c; c = b; b = tam. Thứ tự chép phải đi ngược chiều vòng để không ghi đè giá trị chưa kịp cất."
     },
     "scenario": "Hai cốc nước cam và nước chanh muốn đổi chỗ cho nhau mà không trộn lẫn: cần một cốc trống thứ ba làm chỗ chứa tạm. Biến trong máy tính cũng vậy — muốn hoán đổi hai giá trị phải nhờ một biến tạm.",
     "slug": "bien-va-bo-nho-tam",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Theo dõi giá trị biến qua từng lệnh gán là kĩ năng đọc chương trình và tìm lỗi cơ bản của bảng A."
      },
      {
       "bang": "D1",
       "why": "Scratch dùng biến để lưu điểm, mạng sống và thời gian; hoán đổi cần biến tạm cũng xuất hiện khi đổi vai nhân vật."
      }
     ],
     "title": "Biến và bộ nhớ tạm"
    },
    {
     "code": "1.5",
     "exercises": [
      {
       "hint": "Chu vi = (dai + rong) × 2, kết quả phải là 16.",
       "level": "Dễ",
       "task": "Viết hàm chu_vi(dai, rong) trả về chu vi hình chữ nhật và gọi hàm với dài 5, rộng 3."
      },
      {
       "hint": "Đặt tong = 0, mỗi lượt cộng dien_tich(dai, rong) vào tổng (nút 1.3).",
       "level": "Trung bình",
       "task": "Dùng hàm dien_tich trong bài mẫu tính tổng diện tích ba tấm bìa 5 × 3, 4 × 6 và 2 × 7 bằng vòng lặp qua danh sách các tấm."
      },
      {
       "hint": "Đưa cấu trúc if/elif/else vào trong hàm và dùng return thay cho print.",
       "level": "Nâng cao",
       "task": "Viết hàm xep_loai(điểm) trả về xếp loại Giỏi/Khá/Đạt như nút 1.2, rồi gọi hàm cho các điểm 9; 7; 5 và in kết quả."
      },
      {
       "hint": "Trong hàm đặt vòng lặp cộng dồn; chứng minh dùng cách 2S − S đã học.",
       "level": "Chuyên sâu",
       "task": "Viết hàm tong_gap_doi(n) trả về tổng 1 + 2 + 4 + ... gồm n số hạng (nút 1.3). Kiểm tra tong_gap_doi(10) = 1023 và giải thích vì sao kết quả luôn bằng 2^n − 1."
      }
     ],
     "goal": "Đóng gói một việc lặp lại thành hàm có tên, có dữ liệu vào (tham số) và kết quả trả về, để dùng lại nhiều lần mà chỉ viết một lần.",
     "grades": [
      5
     ],
     "links": [
      "1.1",
      "1.3",
      "1.6"
     ],
     "misconception": {
      "right": "Định nghĩa hàm chỉ là dạy máy cách làm; hàm chỉ chạy khi được gọi. Tham số là chỗ trống nhận giá trị mới ở mỗi lần gọi.",
      "wrong": "Hàm chỉ chạy một lần khi định nghĩa, và tham số là giá trị cố định viết sẵn trong hàm."
     },
     "model": "funcReuse",
     "predict": {
      "answer": 0,
      "explain": "Mỗi lần gọi, tham số nhận giá trị mới: 5 × 3 = 15 và 4 × 6 = 24. Cùng một hàm, dữ liệu vào khác nhau cho kết quả khác nhau.",
      "options": [
       "15 và 24",
       "8 và 10",
       "15 và 15"
      ],
      "q": "Hàm dien_tich(dai, rong) trả về dai × rong. Gọi dien_tich(5, 3) và dien_tich(4, 6) cho kết quả nào?"
     },
     "sample": {
      "formula": "dien_tich(dai, rong) = dai × rong. Tổng = dien_tich(5, 3) + dien_tich(4, 6) = 15 + 24 = 39 (đơn vị diện tích).",
      "frames": [
       {
        "activeEdges": [
         [
          "in",
          "fn"
         ],
         [
          "fn",
          "out"
         ]
        ],
        "caption": "Định nghĩa hàm một lần: nhận dài và rộng, trả về tích của chúng.",
        "edges": [
         [
          "in",
          "fn",
          "đưa vào"
         ],
         [
          "fn",
          "out",
          "trả về"
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "dien_tich(dai, rong)",
         "trả về dai × rong"
        ],
        "label": "Hình A — Dạy máy việc nhỏ",
        "nodes": [
         {
          "id": "in",
          "label": "dai, rong",
          "x": 290,
          "y": 45
         },
         {
          "id": "fn",
          "label": "dien_tich(dai, rong)",
          "x": 290,
          "y": 145
         },
         {
          "id": "out",
          "label": "trả về dai × rong",
          "x": 290,
          "y": 245
         }
        ],
        "type": "flow",
        "viewBox": "0 0 580 300"
       },
       {
        "caption": "dien_tich(5, 3) = 5 × 3 = 15.",
        "hi": [
         0
        ],
        "items": [
         15,
         0
        ],
        "label": "Hình B — Gọi lần thứ nhất",
        "labels": [
         "lần 1",
         "lần 2"
        ],
        "type": "bars"
       },
       {
        "caption": "dien_tich(4, 6) = 4 × 6 = 24. Cùng hàm, số mới.",
        "hi": [
         1
        ],
        "items": [
         15,
         24
        ],
        "label": "Hình C — Gọi lần thứ hai",
        "labels": [
         "lần 1",
         "lần 2"
        ],
        "type": "bars"
       },
       {
        "caption": "Tổng diện tích = 15 + 24 = 39.",
        "hi": [
         2
        ],
        "items": [
         15,
         24,
         39
        ],
        "label": "Hình Z — Cộng tổng",
        "labels": [
         "lần 1",
         "lần 2",
         "tổng"
        ],
        "type": "bars"
       }
      ],
      "input": "Tấm 1: dài 5, rộng 3. Tấm 2: dài 4, rộng 6.",
      "output": "39",
      "problem": "Viết hàm tính diện tích hình chữ nhật. Dùng hàm tính diện tích tấm bìa 5 × 3 và tấm bìa 4 × 6, rồi in tổng diện tích hai tấm.",
      "proof": "Diện tích hình chữ nhật bằng số ô vuông đơn vị xếp vừa trong hình: 5 cột × 3 hàng = 15 ô; 4 cột × 6 hàng = 24 ô. Hàm chỉ đóng gói đúng phép nhân đó, nên mỗi lần gọi cho kết quả bằng diện tích thật. Viết một lần, gọi hai lần: nếu công thức cần sửa, chỉ sửa một chỗ trong hàm.",
      "pseudo": "HÀM dien_tich(dai, rong):\n    TRẢ VỀ dai × rong\ntong ← dien_tich(5, 3) + dien_tich(4, 6)\nIN tong",
      "python": "def dien_tich(dai, rong):\n    return dai * rong\n\ntong = dien_tich(5, 3) + dien_tich(4, 6)\nprint(tong)",
      "scratch": "Tạo khối lệnh mới tên [dien_tich] với hai đầu vào số (dai) và (rong): bên trong đặt [ket_qua] thành ((dai) * (rong)). Chương trình chính: khi bấm cờ xanh → gọi khối dien_tich với (5) và (3), đặt [s1] thành (ket_qua) → gọi khối dien_tich với (4) và (6), đặt [s2] thành (ket_qua) → nói ((s1) + (s2)) trong 2 giây. (Scratch không trả về giá trị trực tiếp nên dùng biến ket_qua để nhận kết quả.)",
      "table": {
       "head": [
        "Lần gọi",
        "dai",
        "rong",
        "Kết quả trả về"
       ],
       "rows": [
        [
         "dien_tich(5, 3)",
         "5",
         "3",
         "15"
        ],
        [
         "dien_tich(4, 6)",
         "4",
         "6",
         "24"
        ],
        [
         "Tổng",
         "—",
         "—",
         "39"
        ]
       ]
      },
      "variant": "Thêm tấm bìa thứ ba 2 × 7: tong = dien_tich(5, 3) + dien_tich(4, 6) + dien_tich(2, 7) = 39 + 14 = 53. Không cần viết lại công thức, chỉ gọi hàm thêm một lần."
     },
     "scenario": "Cô giáo cần tính diện tích nhiều tấm bìa hình chữ nhật khác nhau. Thay vì viết lại phép nhân dài × rộng cho từng tấm, em dạy máy một việc nhỏ tên là dien_tich rồi gọi nó mỗi khi cần.",
     "slug": "ham-dung-lai",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A dùng hàm để tách bài toán lớn thành việc nhỏ, tránh lặp code và dễ kiểm tra từng phần."
      },
      {
       "bang": "D1",
       "why": "Scratch có khối 'tạo khối lệnh của riêng em' — chính là hàm — để nhân vật thực hiện một hành động dùng lại nhiều lần."
      }
     ],
     "title": "Hàm: việc nhỏ dùng lại"
    },
    {
     "code": "1.6",
     "exercises": [
      {
       "hint": "Hình vuông có 4 cạnh bằng nhau: 5 × 4 = 20.",
       "level": "Dễ",
       "task": "Chương trình tính chu vi hình vuông cạnh 5 bằng lệnh chu_vi = 5 * 3. Kết quả sai ở đâu? Sửa lại và in kết quả đúng."
      },
      {
       "hint": "Thử đúng điểm 8 như bảng ở nút 1.2; điều kiện đúng là điểm >= 8.",
       "level": "Trung bình",
       "task": "Chương trình xếp loại dùng điều kiện điểm > 8 cho mức Giỏi nên học sinh 8 điểm bị xếp Khá. Tìm lỗi bằng một trường hợp biên và sửa lại."
      },
      {
       "hint": "range(10) cho các số 0 tới 9; muốn tới 10 phải dùng range(1, 11).",
       "level": "Nâng cao",
       "task": "Chương trình cộng 1 + 2 + ... + 10 dùng vòng lặp range(10) nên chỉ cộng tới 9 và ra 45. Lần theo từng lượt lặp, chỉ ra lượt bị thiếu và sửa thành kết quả đúng 55."
      },
      {
       "hint": "trung_binh = sum(danh_sach) / len(danh_sach); kết quả phải nằm giữa điểm nhỏ nhất và lớn nhất.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình tính trung bình của một danh sách điểm bất kì, tự đếm số lượng điểm bằng len để không bao giờ chia sai số lượng. Thử với [6, 9, 12] và [8, 8, 8, 8], kiểm tra tính hợp lí của từng kết quả."
      }
     ],
     "goal": "Tìm lỗi bằng cách chạy thử từng bước với số liệu cụ thể, so sánh giá trị thật với giá trị mong đợi, và kiểm tra tính hợp lí của kết quả.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.1",
      "1.2",
      "1.4"
     ],
     "misconception": {
      "right": "Máy chỉ báo lỗi cú pháp; lỗi logic (sai công thức, sai điều kiện) vẫn chạy êm mà cho kết quả sai. Chỉ kiểm tra bằng số liệu mẫu và tính hợp lí mới phát hiện được.",
      "wrong": "Chương trình chạy không báo lỗi nghĩa là chương trình đúng."
     },
     "model": "debugStep",
     "predict": {
      "answer": 1,
      "explain": "Trung bình của các số luôn nằm giữa số nhỏ nhất và số lớn nhất. 13,5 > 12 nên chắc chắn có lỗi — ở đây là chia cho 2 thay vì chia cho 3 (số lượng điểm).",
      "options": [
       "Vì 13,5 là số thập phân",
       "Vì điểm trung bình không thể lớn hơn điểm cao nhất là 12",
       "Vì tổng 27 là số lẻ"
      ],
      "q": "Ba điểm là 6, 9, 12. Chương trình tính (6 + 9 + 12) / 2 = 13,5. Vì sao chắc chắn kết quả này sai?"
     },
     "sample": {
      "formula": "Điểm trung bình = (điểm1 + điểm2 + điểm3) / 3 = (6 + 9 + 12) / 3 = 27 / 3 = 9. Số chia phải bằng số lượng điểm, ở đây là 3 chứ không phải 2.",
      "frames": [
       {
        "caption": "Ba điểm: 6, 9 và 12. Trung bình phải nằm giữa 6 và 12.",
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         6,
         9,
         12
        ],
        "label": "Hình A — Ba điểm vào",
        "labels": [
         "điểm 1",
         "điểm 2",
         "điểm 3"
        ],
        "type": "bars"
       },
       {
        "caption": "Bước cộng đúng: tong = 6 + 9 + 12 = 27.",
        "hi": [
         3
        ],
        "items": [
         6,
         9,
         12,
         27
        ],
        "label": "Hình B — Cộng tổng",
        "labels": [
         "6",
         "9",
         "12",
         "tổng"
        ],
        "type": "bars"
       },
       {
        "activeEdges": [
         [
          "a",
          "b"
         ],
         [
          "b",
          "c"
         ]
        ],
        "caption": "Chia cho 2 cho kết quả lớn hơn điểm cao nhất — lỗi nằm ở số chia.",
        "edges": [
         [
          "a",
          "b",
          "kiểm tra"
         ],
         [
          "b",
          "c",
          "kết luận"
         ]
        ],
        "hi": [
         1,
         2
        ],
        "items": [
         "27 / 2 = 13,5",
         "13,5 > 12: vô lí!",
         "chia cho 2 là sai"
        ],
        "label": "Hình C — Chỗ sai lộ diện",
        "nodes": [
         {
          "id": "a",
          "label": "27 / 2 = 13,5",
          "x": 290,
          "y": 45
         },
         {
          "id": "b",
          "kind": "decision",
          "label": "13,5 > 12: vô lí!",
          "x": 290,
          "y": 145
         },
         {
          "id": "c",
          "label": "chia cho 2 là sai",
          "x": 290,
          "y": 245
         }
        ],
        "type": "flow",
        "viewBox": "0 0 580 300"
       },
       {
        "caption": "Sửa thành 27 / 3 = 9. Kết quả 9 nằm giữa 6 và 12, hợp lí.",
        "hi": [
         3
        ],
        "items": [
         6,
         9,
         12,
         9
        ],
        "label": "Hình Z — Sửa và kiểm tra lại",
        "labels": [
         "6",
         "9",
         "12",
         "trung bình"
        ],
        "type": "bars"
       }
      ],
      "input": "điểm1 = 6, điểm2 = 9, điểm3 = 12",
      "output": "9.0",
      "problem": "Chương trình tính điểm trung bình của ba điểm 6, 9, 12 nhưng chia tổng cho 2 nên ra 13,5. Tìm lỗi, sửa lại và in điểm trung bình đúng.",
      "proof": "Trung bình cộng của các số luôn nằm giữa số nhỏ nhất và số lớn nhất: nếu mọi điểm đều ≤ 12 thì tổng ≤ 36, chia cho 3 được ≤ 12; tương tự trung bình ≥ 6. Kết quả 13,5 vi phạm giới hạn trên nên chắc chắn sai. Sau khi sửa, 9 thỏa 6 ≤ 9 ≤ 12 và kiểm tra ngược 9 × 3 = 27 đúng bằng tổng.",
      "pseudo": "ĐỌC điểm1, điểm2, điểm3\ntong ← điểm1 + điểm2 + điểm3\ntrung_binh ← tong / 3\nIN trung_binh",
      "python": "điểm1 = 6\nđiểm2 = 9\nđiểm3 = 12\ntong = điểm1 + điểm2 + điểm3\ntrung_binh = tong / 3\nprint(trung_binh)",
      "scratch": "Khi bấm cờ xanh → đặt [điểm1] thành (6) → đặt [điểm2] thành (9) → đặt [điểm3] thành (12) → đặt [tong] thành (((điểm1) + (điểm2)) + (điểm3)) → đặt [trung_binh] thành ((tong) / (3)) → nói (trung_binh) trong 2 giây. (Bản lỗi chia cho 2; sửa số chia thành 3.)",
      "table": {
       "head": [
        "Bước",
        "Lệnh",
        "Giá trị",
        "Nhận xét"
       ],
       "rows": [
        [
         "1",
         "tong = 6 + 9 + 12",
         "27",
         "Đúng"
        ],
        [
         "2",
         "trung_binh = tong / 2",
         "13,5",
         "Sai: lớn hơn điểm cao nhất 12"
        ],
        [
         "3",
         "Sửa: trung_binh = tong / 3",
         "9,0",
         "Đúng: nằm giữa 6 và 12"
        ],
        [
         "4",
         "Kiểm tra ngược: 9 × 3",
         "27",
         "Khớp với tổng"
        ]
       ]
      },
      "variant": "Với bốn điểm 6, 9, 12, 9: tong = 36, trung bình = 36 / 4 = 9. Số chia luôn bằng số lượng điểm — đây chính là chỗ dễ sai khi thêm hoặc bớt dữ liệu."
     },
     "scenario": "Chương trình tính điểm trung bình cho ra 13,5 trong khi thang điểm chỉ tới 10. Kết quả vô lí là dấu hiệu có lỗi. Gỡ lỗi không phải đoán mò: em lần theo từng lệnh, ghi lại giá trị sau mỗi bước để tìm đúng chỗ sai.",
     "slug": "go-loi-tung-buoc",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A chấm bằng nhiều bộ dữ liệu thử; biết tự kiểm tra và gỡ lỗi từng bước quyết định bài đúng hay sai."
      },
      {
       "bang": "M1",
       "why": "Kiểm tra tính hợp lí (trung bình nằm giữa min và max) là tư duy toán để phát hiện đáp án vô lí."
      },
      {
       "bang": "D1",
       "why": "Khi nhân vật Scratch hành động lạ, cách sửa là chạy từng khối lệnh và quan sát biến thay đổi sau mỗi khối."
      }
     ],
     "title": "Gỡ lỗi từng bước"
    },
    {
     "code": "1.7",
     "exercises": [
      {
       "hint": "Bảng cuối cùng: đỏ 4, xanh 3, vàng 1; tổng 4 + 3 + 1 = 8 đúng bằng số màu trong dãy.",
       "level": "Dễ",
       "task": "Đếm bằng tay tần suất các màu trong dãy: đỏ, xanh, đỏ, vàng, xanh, đỏ, xanh, đỏ. Lập bảng đếm sau mỗi màu và kiểm tra tổng tần suất."
      },
      {
       "hint": "Dùng lại khuôn bài mẫu, thay danh sách phiếu bằng dãy số. Kết quả đúng: 4 xuất hiện 4 lần, 7 xuất hiện 3 lần, 9 xuất hiện 3 lần.",
       "level": "Trung bình",
       "task": "Viết chương trình Python đếm tần suất các số trong dãy [4, 7, 4, 9, 7, 4, 9, 9, 7, 4] bằng bảng đếm một lượt, in từng số kèm số lần xuất hiện."
      },
      {
       "hint": "Duyệt các ô của bảng đếm để tìm giá trị lớn nhất trước (5), rồi duyệt lần nữa in mọi loại có số đếm bằng giá trị đó.",
       "level": "Nâng cao",
       "task": "Từ bảng đếm của bài mẫu, viết chương trình tìm loại trái cây được bầu nhiều nhất và số phiếu của nó, không đếm lại chồng phiếu. Nếu hai loại bằng phiếu nhau thì in cả hai."
      },
      {
       "hint": "Một lượt: 5 000 lần xét. Đếm lại: 20 × 5 000 = 100 000 lần xét. Bảng đếm cần 20 ô nhớ; đếm lại chỉ hợp lí khi số phiếu và số loại đều rất nhỏ.",
       "level": "Chuyên sâu",
       "task": "Một cuộc khảo sát có 5 000 phiếu và 20 loại lựa chọn. So sánh số lần xét phiếu của bảng đếm một lượt với cách đếm lại từng loại. Bảng đếm tốn thêm bộ nhớ gì, và khi nào cách đếm lại từng loại vẫn chấp nhận được?"
      }
     ],
     "goal": "Đếm số lần xuất hiện của từng loại trong một lượt duyệt duy nhất bằng bảng đếm, kiểm tra tổng tần suất bằng số phần tử, và so sánh với cách đếm lại từng loại.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.3",
      "1.4",
      "2.7",
      "3.6"
     ],
     "misconception": {
      "right": "Chỉ cần một lượt: mỗi phần tử tăng đúng một ô trong bảng đếm, nên 12 phiếu tốn 12 lần tăng ô. Đếm lại từng loại với 4 loại tốn 4 × 12 = 48 lần xét phiếu. Sắp xếp trước là một cách khác, không phải điều kiện bắt buộc.",
      "wrong": "Muốn đếm mỗi loại xuất hiện mấy lần thì phải rà lại toàn bộ danh sách một lần cho mỗi loại, hoặc phải sắp xếp danh sách trước rồi mới đếm được."
     },
     "model": "frequencyCount",
     "predict": {
      "answer": 0,
      "explain": "Mỗi loại chỉ có một ô trong bảng đếm. Gặp thêm một phiếu táo thì tăng ô táo từ 2 lên 3; các ô khác giữ nguyên. Không tạo ô táo thứ hai.",
      "options": [
       "táo 3, cam 2, xoài 1",
       "táo 2, cam 2, xoài 1, táo 1 (thêm một ô táo mới)",
       "táo 3, cam 3, xoài 1"
      ],
      "q": "Đã xét 5 phiếu đầu (táo, cam, táo, xoài, cam), bảng đếm là táo 2, cam 2, xoài 1. Phiếu thứ sáu là táo. Bảng đếm sau phiếu này là gì?"
     },
     "sample": {
      "formula": "Một lượt duyệt: mỗi phiếu trong n = 12 phiếu tăng đúng một ô, tức 12 lần tăng ô. Cách đếm lại từng loại phải xét cả 12 phiếu cho mỗi loại trong k = 4 loại: 4 × 12 = 48 lần xét. Tổng quát: bảng đếm một lượt tốn n thao tác, đếm lại từng loại tốn k × n thao tác.",
      "frames": [
       {
        "caption": "Xét phiếu từ trái sang phải, mỗi phiếu chỉ xét đúng một lần. Phiếu đầu tiên là táo.",
        "hi": [
         0
        ],
        "items": [
         "táo",
         "cam",
         "táo",
         "xoài",
         "cam",
         "táo",
         "chuối",
         "cam",
         "táo",
         "xoài",
         "cam",
         "táo"
        ],
        "label": "Hình A — Chồng 12 phiếu",
        "labels": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8,
         9,
         10,
         11,
         12
        ],
        "type": "array"
       },
       {
        "caption": "Sau 5 phiếu đầu, bảng đếm theo thứ tự táo, cam, xoài, chuối là 2, 2, 1, 0. Chuối chưa xuất hiện nên ô của nó vẫn bằng 0.",
        "hi": [
         0,
         1
        ],
        "items": [
         2,
         2,
         1,
         0
        ],
        "label": "Hình B — Bảng đếm sau 5 phiếu",
        "labels": [
         "táo",
         "cam",
         "xoài",
         "chuối"
        ],
        "type": "bars"
       },
       {
        "caption": "Phiếu thứ bảy là chuối đầu tiên: ô chuối tăng từ 0 lên 1. Sau 8 phiếu, bảng đếm là táo 3, cam 3, xoài 1, chuối 1.",
        "hi": [
         3
        ],
        "items": [
         3,
         3,
         1,
         1
        ],
        "label": "Hình C — Bảng đếm sau 8 phiếu",
        "labels": [
         "táo",
         "cam",
         "xoài",
         "chuối"
        ],
        "type": "bars"
       },
       {
        "caption": "Hết 12 phiếu: táo 5, cam 4, xoài 2, chuối 1. Tổng 5 + 4 + 2 + 1 = 12, khớp đúng số phiếu.",
        "hi": [
         0
        ],
        "items": [
         5,
         4,
         2,
         1
        ],
        "label": "Hình Z — Bảng đếm cuối cùng",
        "labels": [
         "táo",
         "cam",
         "xoài",
         "chuối"
        ],
        "type": "bars"
       }
      ],
      "input": "phieu = [\"táo\", \"cam\", \"táo\", \"xoài\", \"cam\", \"táo\", \"chuối\", \"cam\", \"táo\", \"xoài\", \"cam\", \"táo\"]",
      "output": "táo: 5\ncam: 4\nxoài: 2\nchuối: 1",
      "problem": "12 phiếu bầu trái cây yêu thích lần lượt là: táo, cam, táo, xoài, cam, táo, chuối, cam, táo, xoài, cam, táo. Đếm số phiếu của từng loại trong một lượt duyệt và in bảng đếm.",
      "proof": "Mỗi phiếu đóng góp đúng 1 vào đúng một ô, nên sau khi xét hết, ô của một loại bằng số phiếu của loại đó và tổng các ô bằng 12. Đếm tay kiểm chứng: táo ở các vị trí 1, 3, 6, 9, 12 là 5 phiếu; cam ở vị trí 2, 5, 8, 11 là 4 phiếu; xoài ở vị trí 4, 10 là 2 phiếu; chuối ở vị trí 7 là 1 phiếu. Khớp với bảng đếm.",
      "pseudo": "bang_dem ← bảng rỗng\nLẶP QUA từng phiếu trong phieu:\n    NẾU phiếu chưa có ô trong bang_dem THÌ:\n        tạo ô cho phiếu với giá trị 0\n    tăng ô của phiếu lên 1\nLẶP QUA từng loại trong bang_dem:\n    IN loại và số đếm của loại",
      "python": "phieu = [\"táo\", \"cam\", \"táo\", \"xoài\", \"cam\", \"táo\", \"chuối\", \"cam\", \"táo\", \"xoài\", \"cam\", \"táo\"]\nbang_dem = {}\nfor mon in phieu:\n    if mon not in bang_dem:\n        bang_dem[mon] = 0\n    bang_dem[mon] = bang_dem[mon] + 1\nfor mon in bang_dem:\n    print(mon + \": \" + str(bang_dem[mon]))",
      "scratch": "khi bấm cờ xanh\nxóa tất cả khỏi [loại v]\nxóa tất cả khỏi [số đếm v]\nđặt [i v] thành (1)\nlặp lại (độ dài của [phiếu v]) lần\n  đặt [món v] thành (mục (i) của [phiếu v])\n  nếu <[loại v] chứa (món)?> thì\n    đặt [vị trí v] thành (mục # của (món) trong [loại v])\n    thay thế mục (vị trí) của [số đếm v] bằng ((mục (vị trí) của [số đếm v]) + (1))\n  nếu không thì\n    thêm (món) vào [loại v]\n    thêm (1) vào [số đếm v]\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Cách đếm",
        "Số lần xét phiếu (12 phiếu, 4 loại)",
        "Số lần xét phiếu (1 200 phiếu, 4 loại)",
        "Nhận xét"
       ],
       "rows": [
        [
         "Bảng đếm một lượt",
         "12",
         "1 200",
         "Mỗi phiếu xét một lần, tăng một ô"
        ],
        [
         "Đếm lại từng loại",
         "48",
         "4 800",
         "Rà cả chồng phiếu 4 lần, mỗi lần cho một loại"
        ],
        [
         "Kiểm tra tổng tần suất",
         "5 + 4 + 2 + 1 = 12",
         "Tổng các ô = 1 200",
         "Tổng phải bằng số phiếu, lệch là đếm sai"
        ]
       ]
      },
      "variant": "Thêm một phiếu «xoài» vào cuối chồng phiếu: chỉ ô xoài tăng từ 2 lên 3, không cần đếm lại từ đầu. Cùng ý tưởng này đếm được số lần mỗi chữ cái xuất hiện trong một từ, số bạn chọn mỗi câu trả lời trong bài kiểm tra, hay số lần mỗi nhân vật được chọn trong trò chơi."
     },
     "scenario": "Lớp khảo sát trái cây yêu thích, 12 phiếu lần lượt là táo, cam, táo, xoài, cam, táo, chuối, cam, táo, xoài, cam, táo. Thay vì rà lại cả chồng phiếu cho từng loại trái cây, em lập một bảng đếm: gặp phiếu nào thì tăng đúng ô của loại đó lên 1. Đi hết chồng phiếu một lần là có đủ kết quả.",
     "slug": "dem-tan-suat",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đếm tần suất bằng từ điển hoặc danh sách đếm là dạng bài Python cốt lõi: một vòng lặp, mỗi phần tử cập nhật đúng một ô, rồi tìm loại xuất hiện nhiều nhất."
      },
      {
       "bang": "M1",
       "why": "Tổng mọi tần suất phải bằng tổng số phiếu (5 + 4 + 2 + 1 = 12) là phép kiểm tra toán học, và tỉ lệ từng loại là nền của bảng thống kê, biểu đồ cột."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, hai danh sách song song «loại» và «số đếm» làm bảng bầu chọn trực tiếp: nhân vật được chọn thì cột của nhân vật đó tăng lên 1."
      }
     ],
     "title": "Đếm tần suất — bảng đếm một lượt"
    },
    {
     "code": "1.8",
     "exercises": [
      {
       "hint": "tong đi 5 → 8 → 17 → 19; trung bình 19 / 4 = 4,75.",
       "level": "Dễ",
       "task": "Tính tay tổng sau từng số với dãy 5, 3, 9, 2 rồi cho biết trung bình."
      },
      {
       "hint": "Tổng 63, trung bình 12,6. Chỉ một vòng lặp cộng dồn rồi một phép chia.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tính tổng và trung bình của [12, 7, 20, 9, 15] bằng biến dồn."
      },
      {
       "hint": "Tổng thành 49, trung bình khoảng 8,17 — thừa đúng 1. Số 0 là phần tử trung hòa của phép cộng: cộng 0 không đổi tổng, nên tổng ban đầu phải là 0.",
       "level": "Nâng cao",
       "task": "Một bạn đặt tong = 1 lúc bắt đầu thay vì 0. Kết quả sai lệch thế nào với bài mẫu, và vì sao 0 là giá trị khởi đầu đúng?"
      },
      {
       "hint": "Hai biến dồn song song: tổng và dem_dat, cập nhật trong cùng vòng lặp. Mỗi điểm chỉ đọc một lần nên O(n) với hằng số nhỏ hơn quét hai lượt.",
       "level": "Chuyên sâu",
       "task": "Thiết kế chương trình vừa tính trung bình vừa đếm số điểm từ 8 trở lên trong một lượt quét duy nhất, rồi giải thích vì sao không cần quét hai lần."
      }
     ],
     "goal": "Dùng một biến dồn (accumulator) quét dữ liệu đúng một lượt để tính tổng và trung bình, không cần cộng lại từ đầu mỗi lần thêm số mới.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.3",
      "1.4",
      "1.7",
      "1.9"
     ],
     "misconception": {
      "right": "Một biến dồn tong = tong + x sau mỗi số cho cùng kết quả, quét đúng một lượt; thêm số mới chỉ tốn một phép cộng.",
      "wrong": "Muốn tính tổng phải viết một phép cộng dài chứa mọi số, thêm số mới là viết lại từ đầu."
     },
     "model": "accumulator",
     "predict": {
      "answer": 0,
      "explain": "tong cộng dồn từng điểm: 0 + 8 = 8, 8 + 6 = 14, 14 + 9 = 23. Biến dồn nhớ toàn bộ quá khứ, không chỉ số vừa đọc.",
      "options": [
       "23",
       "9 (điểm vừa đọc)",
       "8 (điểm đầu tiên)"
      ],
      "q": "Sau khi đọc 3 điểm đầu 8, 6, 9, biến tổng bằng bao nhiêu?"
     },
     "sample": {
      "formula": "tong mới = tong cũ + điểm vừa đọc. Sau n số, trung bình = tong / n. Quét n số tốn n phép cộng và một phép chia: O(n) thời gian, O(1) bộ nhớ thêm.",
      "frames": [
       {
        "caption": "Biến tổng bắt đầu bằng 0, chưa đọc điểm nào.",
        "hi": [
         0
        ],
        "items": [
         8,
         6,
         9,
         7,
         10,
         8
        ],
        "label": "Hình A — Sáu điểm chưa cộng",
        "pointers": {
         "đọc tiếp": 0
        },
        "type": "array"
       },
       {
        "caption": "Sau 8, 6, 9: tong = 23. Cột cao dần là tổng sau mỗi điểm.",
        "hi": [
         2
        ],
        "items": [
         8,
         14,
         23
        ],
        "label": "Hình B — Cộng dồn tới điểm thứ ba",
        "labels": [
         "sau 8",
         "sau 6",
         "sau 9"
        ],
        "type": "bars"
       },
       {
        "caption": "Thêm 7 rồi 10: tổng đi 23 → 30 → 40.",
        "hi": [
         4
        ],
        "items": [
         8,
         14,
         23,
         30,
         40
        ],
        "label": "Hình C — Cộng dồn tới điểm thứ năm",
        "labels": [
         "8",
         "14",
         "23",
         "30",
         "40"
        ],
        "type": "bars"
       },
       {
        "caption": "Cộng điểm cuối 8: tong = 48. Trung bình = 48 / 6 = 8,0.",
        "done": [
         5
        ],
        "items": [
         8,
         14,
         23,
         30,
         40,
         48
        ],
        "label": "Hình Z — Tổng 48, trung bình 8,0",
        "labels": [
         "8",
         "14",
         "23",
         "30",
         "40",
         "48"
        ],
        "type": "bars"
       }
      ],
      "input": "điểm = [8, 6, 9, 7, 10, 8]",
      "output": "Tổng: 48\nTrung bình: 8.0",
      "problem": "Điểm của 6 bạn là 8, 6, 9, 7, 10, 8. Dùng biến dồn quét một lượt để tính tổng điểm và điểm trung bình.",
      "proof": "Sau khi đọc k điểm đầu, tổng bằng tổng của đúng k điểm đó: đúng với k = 0 (tong = 0), và mỗi bước cộng thêm điểm thứ k + 1 nên vẫn đúng cho k + 1. Đọc hết 6 điểm, tong = 8 + 6 + 9 + 7 + 10 + 8 = 48, trung bình 48 / 6 = 8,0.",
      "pseudo": "tong ← 0\nLẶP QUA từng điểm d trong điểm:\n    tổng ← tổng + d\nIN tổng và tong / số điểm",
      "python": "điểm = [8, 6, 9, 7, 10, 8]\ntong = 0\nfor d in điểm:\n    tong = tong + d\nprint(\"Tổng:\", tong)\nprint(\"Trung bình:\", tong / len(điểm))",
      "scratch": "khi bấm cờ xanh\nđặt [tong v] thành (0)\nđặt [i v] thành (1)\nlặp lại (độ dài của [điểm v]) lần\n  thay đổi [tong v] một lượng (mục (i) của [điểm v])\n  thay đổi [i v] một lượng (1)\nnói (kết hợp [Tổng: ] (tong))",
      "table": {
       "head": [
        "Bước",
        "Điểm vừa đọc",
        "tong sau bước"
       ],
       "rows": [
        [
         "0 (bắt đầu)",
         "—",
         "0"
        ],
        [
         "1",
         "8",
         "8"
        ],
        [
         "2",
         "6",
         "14"
        ],
        [
         "3",
         "9",
         "23"
        ],
        [
         "4",
         "7",
         "30"
        ],
        [
         "5",
         "10",
         "40"
        ],
        [
         "6",
         "8",
         "48"
        ],
        [
         "Chia",
         "48 / 6",
         "8,0"
        ]
       ]
      },
      "variant": "Đổi dữ liệu: tiền bán hàng từng ngày, số trang đọc mỗi tối. Thêm điều kiện: chỉ cộng điểm từ 8 trở lên (kết hợp nút 1.2), hoặc đếm luôn số điểm đạt để tính tỉ lệ — vẫn một lượt quét."
     },
     "scenario": "Cô giáo có điểm của 6 bạn: 8, 6, 9, 7, 10, 8. Thay vì bấm máy cộng một dãy dài rồi dễ sót số, em giữ một biến tổng bắt đầu bằng 0, đọc từng điểm và cộng dồn vào tong. Đọc hết 6 điểm, tổng là tổng; chia tổng cho 6 được điểm trung bình. Thêm một bạn thứ bảy cũng chỉ cần cộng thêm một lần, không tính lại sáu bạn đầu.",
     "slug": "tong-va-trung-binh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Biến dồn trong vòng lặp là bài Python nền tảng: tổng, trung bình, đếm điều kiện."
      },
      {
       "bang": "M1",
       "why": "Tổng và trung bình cộng là toán thống kê lớp 4–5, đếm bước cộng dồn rèn tính cẩn thận."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, biến tổng cộng điểm trò chơi qua từng lượt chơi đúng là biến dồn."
      }
     ],
     "title": "Tổng và trung bình một lượt — biến dồn"
    },
    {
     "code": "1.9",
     "exercises": [
      {
       "hint": "Nhà vô địch đi 4 → 9 → 9 → 9 → 9; số 9 thứ hai hòa nên vị trí đầu tiên (vị trí 1) được giữ.",
       "level": "Dễ",
       "task": "Chạy tay tìm số lớn nhất của [4, 9, 2, 9, 7], ghi nhà vô địch sau mỗi bước."
      },
      {
       "hint": "Cao nhất 34 ở vị trí 2, thấp nhất 28 ở vị trí 5.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm nhiệt độ cao nhất và thấp nhất trong [31, 29, 34, 30, 34, 28] kèm vị trí đầu tiên."
      },
      {
       "hint": "Mỗi lần so sánh loại được tối đa một ứng viên (kẻ thua). Muốn còn một nhà vô địch từ n ứng viên phải loại n − 1 người, nên cần ít nhất n − 1 lần so sánh — thuật toán nhà vô địch đạt đúng giới hạn này.",
       "level": "Nâng cao",
       "task": "Vì sao tìm số lớn nhất trong n số không thể dùng ít hơn n − 1 lần so sánh? Lập luận bằng cách loại dần ứng viên."
      },
      {
       "hint": "Giữ hai ngôi: nhất và nhì. Người mới thắng nhất thì nhất cũ xuống nhì; hòa nhất thì vào nhì. Với [91, 88, 91] đáp án nhất 91, nhì 91.",
       "level": "Chuyên sâu",
       "task": "Thiết kế cách tìm cả số lớn nhất và lớn thứ hai trong một lượt quét, cẩn thận khi số lớn nhất xuất hiện hai lần."
      }
     ],
     "goal": "Tìm phần tử lớn nhất và nhỏ nhất bằng cách giữ một nhà vô địch hiện tại và cho từng phần tử còn lại thách đấu đúng một lần.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.8",
      "2.2",
      "3.1",
      "6.1"
     ],
     "misconception": {
      "right": "Sắp xếp tốn nhiều bước hơn hẳn. Giữ một nhà vô địch và thách đấu từng phần tử chỉ cần n − 1 lần so sánh cho mỗi cực trị.",
      "wrong": "Muốn tìm số lớn nhất phải sắp xếp cả dãy trước rồi lấy số cuối."
     },
     "model": "championScan",
     "predict": {
      "answer": 0,
      "explain": "72 giữ ngôi đầu, 85 thách đấu thắng nên lên ngôi, 79 thua 85 nên ngôi vẫn là 85. Nhà vô địch chỉ đổi khi có người thắng thật.",
      "options": [
       "85 cm",
       "79 cm (bạn vừa xét)",
       "72 cm (bạn đầu tiên)"
      ],
      "q": "Sau khi xét 72, 85, 79, nhà vô địch xa nhất tạm thời là ai?"
     },
     "sample": {
      "formula": "Mỗi cực trị cần n − 1 lần so sánh (6 bạn: 5 lần cho xa nhất, 5 lần cho gần nhất). Không thể ít hơn: mỗi phần tử trừ nhà vô địch phải thua ít nhất một trận mới bị loại.",
      "frames": [
       {
        "caption": "Bạn đầu tiên giữ cả hai ngôi tạm thời.",
        "hi": [
         0
        ],
        "items": [
         72,
         85,
         79,
         91,
         88,
         91
        ],
        "label": "Hình A — Sáu thành tích, nhà vô địch đầu là 72",
        "type": "bars"
       },
       {
        "caption": "79 thách đấu sau đó nhưng thua 85.",
        "done": [
         0
        ],
        "hi": [
         1
        ],
        "items": [
         72,
         85,
         79,
         91,
         88,
         91
        ],
        "label": "Hình B — 85 thắng 72, lên ngôi xa nhất",
        "type": "bars"
       },
       {
        "caption": "88 thua 91; bạn 91 thứ hai hòa chứ không thắng nên không thay ngôi.",
        "done": [
         0
        ],
        "hi": [
         3
        ],
        "items": [
         72,
         85,
         79,
         91,
         88,
         91
        ],
        "label": "Hình C — 91 lên ngôi xa nhất",
        "type": "bars"
       },
       {
        "caption": "Quét hết 6 bạn: hai ngôi đã chốt.",
        "done": [
         0,
         3
        ],
        "items": [
         72,
         85,
         79,
         91,
         88,
         91
        ],
        "label": "Hình Z — Xa nhất 91 (vị trí 3), gần nhất 72 (vị trí 0)",
        "type": "bars"
       }
      ],
      "input": "thanh_tich = [72, 85, 79, 91, 88, 91]",
      "output": "Xa nhất: 91 ở vị trí 3\nGần nhất: 72 ở vị trí 0",
      "problem": "Thành tích nhảy xa của 6 bạn là 72, 85, 79, 91, 88, 91 cm. Tìm thành tích xa nhất, gần nhất và vị trí đầu tiên đạt xa nhất, chỉ quét một lượt.",
      "proof": "Sau khi xét k bạn đầu, hai nhà vô địch là xa nhất và gần nhất trong đúng k bạn đó, vì người mới chỉ thay ngôi khi thắng nhà vô địch hiện tại. Xét hết 6 bạn: xa nhất 91 ở vị trí 3 (bạn 91 ở vị trí 5 chỉ hòa nên vị trí đầu tiên được giữ), gần nhất 72 ở vị trí 0.",
      "pseudo": "xa ← phần tử đầu, gan ← phần tử đầu\nLẶP QUA từng phần tử còn lại x:\n    NẾU x > xa: xa ← x\n    NẾU x < gan: gan ← x\nIN xa và gan",
      "python": "thanh_tich = [72, 85, 79, 91, 88, 91]\nxa = gan = thanh_tich[0]\nvi_tri_xa = vi_tri_gan = 0\nfor i in range(1, len(thanh_tich)):\n    if thanh_tich[i] > xa:\n        xa = thanh_tich[i]\n        vi_tri_xa = i\n    if thanh_tich[i] < gan:\n        gan = thanh_tich[i]\n        vi_tri_gan = i\nprint(\"Xa nhất:\", xa, \"ở vị trí\", vi_tri_xa)\nprint(\"Gần nhất:\", gan, \"ở vị trí\", vi_tri_gan)",
      "scratch": "khi bấm cờ xanh\nđặt [xa nhất v] thành (mục (1) của [thành tích v])\nđặt [i v] thành (2)\nlặp lại ((độ dài của [thành tích v]) - (1)) lần\n  nếu <(mục (i) của [thành tích v]) > (xa nhất)> thì\n    đặt [xa nhất v] thành (mục (i) của [thành tích v])\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Bạn xét",
        "Thách đấu xa nhất",
        "Thách đấu gần nhất",
        "Ngôi sau bước"
       ],
       "rows": [
        [
         "72 (đầu)",
         "giữ ngôi",
         "giữ ngôi",
         "xa 72 · gần 72"
        ],
        [
         "85",
         "85 > 72: thay ngôi",
         "85 > 72: giữ",
         "xa 85 · gần 72"
        ],
        [
         "79",
         "79 < 85: giữ",
         "79 > 72: giữ",
         "xa 85 · gần 72"
        ],
        [
         "91",
         "91 > 85: thay ngôi",
         "91 > 72: giữ",
         "xa 91 · gần 72"
        ],
        [
         "88",
         "88 < 91: giữ",
         "88 > 72: giữ",
         "xa 91 · gần 72"
        ],
        [
         "91",
         "hòa 91: giữ vị trí đầu",
         "91 > 72: giữ",
         "xa 91 · gần 72"
        ]
       ]
      },
      "variant": "Đổi bài toán: tìm ngày mưa nhiều nhất trong tháng, học sinh cao nhất lớp. Thêm yêu cầu tìm cả vị trí cuối cùng đạt cực trị: chỉ cần đổi dấu > thành >= và giải thích khác biệt."
     },
     "scenario": "Sáu bạn nhảy xa được 72, 85, 79, 91, 88, 91 cm. Muốn biết bạn nhảy xa nhất và gần nhất mà không sắp xếp cả dãy, em giữ hai nhà vô địch: xa nhất tạm thời và gần nhất tạm thời, bắt đầu đều là bạn đầu tiên 72. Mỗi bạn tiếp theo thách đấu: xa hơn nhà vô địch xa thì thay ngôi, gần hơn nhà vô địch gần thì thay ngôi. Quét hết một lượt là có đáp án.",
     "slug": "nha-vo-dich",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Tìm max/min một lượt kèm vị trí là dạng bài Python kinh điển của Bảng A."
      },
      {
       "bang": "M1",
       "why": "So sánh và loại dần ứng viên là tư duy lập luận giới hạn n − 1 lần so sánh."
      },
      {
       "bang": "D1",
       "why": "Bảng điểm cao nhất trong trò chơi Scratch cập nhật đúng kiểu nhà vô địch."
      }
     ],
     "title": "Nhà vô địch — lớn nhất, nhỏ nhất một lượt"
    },
    {
     "code": "1.10",
     "exercises": [
      {
       "hint": "P = [0, 3, 8, 9, 15]; tổng ngày 2–3 = P[3] − P[1] = 9 − 3 = 6 = 5 + 1.",
       "level": "Dễ",
       "task": "Lập bảng P cho [3, 5, 1, 6] và tính tổng đoạn ngày 2–3 bằng một phép trừ."
      },
      {
       "hint": "P = [0, 10, 14, 21, 28, 30, 39, 40]; đoạn 3–6 = 39 − 14 = 25; đoạn 1–7 = 40.",
       "level": "Trung bình",
       "task": "Viết chương trình Python lập P cho [10, 4, 7, 7, 2, 9, 1] rồi trả lời tổng đoạn 3–6 và đoạn 1–7."
      },
      {
       "hint": "P[4] − P[2] = 22 − 11 = 11, thiếu mất ngày 2 (7 quyển) vì P[2] đã chứa cả ngày 2. Phải trừ P[l − 1], phần nằm hoàn toàn trước đoạn.",
       "level": "Nâng cao",
       "task": "Một bạn tính tổng đoạn l..r bằng P[r] − P[l]. Chỉ ra sai ở đâu bằng đoạn ngày 2–4 của bài mẫu."
      },
      {
       "hint": "Cộng trực tiếp khoảng 500 000 phép cộng. Tiền tố: 1 000 phép lập bảng + 1 000 phép trừ = 2 000 thao tác, nhanh hơn khoảng 250 lần.",
       "level": "Chuyên sâu",
       "task": "Có 1 000 ngày và 1 000 câu hỏi tổng đoạn. So sánh chi phí cộng trực tiếp từng đoạn (trung bình đoạn dài 500) với bảng tiền tố."
      }
     ],
     "goal": "Tiền xử lí một bảng tổng dồn để trả lời tổng của bất kì đoạn liên tiếp nào bằng một phép trừ, thay vì cộng lại cả đoạn mỗi lần hỏi.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.8",
      "1.11",
      "7.11",
      "6.6"
     ],
     "misconception": {
      "right": "Mỗi câu hỏi tổng đoạn chỉ tốn một phép trừ bất kể đoạn dài bao nhiêu, sau một lần lập bảng O(n). Đoạn càng dài, càng nhiều câu hỏi, lợi thế càng lớn.",
      "wrong": "Bảng tiền tố chỉ là bảng cộng dồn cho đẹp, hỏi đoạn nào vẫn phải cộng các số trong đoạn đó."
     },
     "model": "prefixSum",
     "predict": {
      "answer": 0,
      "explain": "P[4] là tổng 4 ngày đầu, P[1] là tổng ngày đầu tiên nằm ngoài đoạn. Trừ đi phần ngoài đoạn còn 7 + 2 + 9 = 18.",
      "options": [
       "P[4] − P[1] = 22 − 4 = 18",
       "P[4] − P[2] = 22 − 11 = 11",
       "P[5] − P[1] = 27 − 4 = 23"
      ],
      "q": "P = [0, 4, 11, 13, 22, 27, 35]. Tổng ngày 2 đến 4 (7 + 2 + 9) bằng phép trừ nào?"
     },
     "sample": {
      "formula": "P[0] = 0, P[k] = P[k − 1] + a[k]. Tổng đoạn l..r = P[r] − P[l − 1]. Lập bảng O(n), mỗi câu hỏi O(1).",
      "frames": [
       {
        "caption": "Sáu ngày: 4, 7, 2, 9, 5, 8 quyển.",
        "hi": [
         1,
         2,
         3
        ],
        "items": [
         4,
         7,
         2,
         9,
         5,
         8
        ],
        "label": "Hình A — Sách bán từng ngày",
        "labels": [
         "ngày 1",
         "ngày 2",
         "ngày 3",
         "ngày 4",
         "ngày 5",
         "ngày 6"
        ],
        "type": "bars"
       },
       {
        "caption": "P[0] = 0, P[1] = 4, P[2] = 11, P[3] = 13: mỗi ô cộng thêm một ngày.",
        "hi": [
         3
        ],
        "items": [
         0,
         4,
         11,
         13
        ],
        "label": "Hình B — Bảng tiền tố P đang lớn dần",
        "labels": [
         "P0",
         "P1",
         "P2",
         "P3"
        ],
        "type": "bars"
       },
       {
        "caption": "P = [0, 4, 11, 13, 22, 27, 35]. Ô cuối là tổng cả 6 ngày.",
        "hi": [
         1,
         4
        ],
        "items": [
         0,
         4,
         11,
         13,
         22,
         27,
         35
        ],
        "label": "Hình C — Bảng P hoàn chỉnh",
        "labels": [
         "P0",
         "P1",
         "P2",
         "P3",
         "P4",
         "P5",
         "P6"
        ],
        "type": "bars"
       },
       {
        "caption": "Ngày 2–4: P4 − P1 = 18. Cả 6 ngày: P6 − P0 = 35. Ngày 3: P3 − P2 = 2.",
        "done": [
         0,
         1,
         2
        ],
        "items": [
         18,
         35,
         2
        ],
        "label": "Hình Z — Ba câu hỏi, ba phép trừ",
        "labels": [
         "ngày 2–4",
         "cả 6 ngày",
         "ngày 3"
        ],
        "type": "bars"
       }
      ],
      "input": "ban = [4, 7, 2, 9, 5, 8]",
      "output": "P = [0, 4, 11, 13, 22, 27, 35]\nNgày 2-4: 18\nCả 6 ngày: 35\nNgày 3: 2",
      "problem": "Số sách bán 6 ngày là 4, 7, 2, 9, 5, 8. Lập bảng tổng tiền tố rồi trả lời: tổng ngày 2–4, tổng cả 6 ngày, tổng riêng ngày 3.",
      "proof": "P[r] chứa tổng từ ngày 1 đến r, P[l − 1] chứa tổng từ ngày 1 đến l − 1. Trừ hai tổng, phần ngày 1..l − 1 triệt tiêu, còn đúng tổng l..r. Kiểm chứng: 22 − 4 = 18 = 7 + 2 + 9; 35 − 0 = 35; 13 − 11 = 2.",
      "pseudo": "P ← [0]\nLẶP QUA từng ngày x: thêm (P cuối + x) vào P\ntổng đoạn l..r = P[r] − P[l − 1]",
      "python": "ban = [4, 7, 2, 9, 5, 8]\nP = [0]\nfor x in ban:\n    P.append(P[-1] + x)\nprint(\"P =\", P)\nprint(\"Ngày 2-4:\", P[4] - P[1])\nprint(\"Cả 6 ngày:\", P[6] - P[0])\nprint(\"Ngày 3:\", P[3] - P[2])",
      "scratch": "khi bấm cờ xanh\nxóa tất cả khỏi [P v]\nthêm (0) vào [P v]\nđặt [i v] thành (1)\nlặp lại (độ dài của [bán v]) lần\n  thêm ((mục cuối của [P v]) + (mục (i) của [bán v])) vào [P v]\n  thay đổi [i v] một lượng (1)\nnói ((mục (5) của [P v]) - (mục (2) của [P v]))",
      "table": {
       "head": [
        "Việc",
        "Phép tính",
        "Kết quả",
        "Cộng trực tiếp để đối chiếu"
       ],
       "rows": [
        [
         "Lập P",
         "6 phép cộng dồn",
         "[0, 4, 11, 13, 22, 27, 35]",
         "—"
        ],
        [
         "Hỏi ngày 2–4",
         "P[4] − P[1] = 22 − 4",
         "18",
         "7 + 2 + 9 = 18"
        ],
        [
         "Hỏi cả 6 ngày",
         "P[6] − P[0] = 35 − 0",
         "35",
         "4+7+2+9+5+8 = 35"
        ],
        [
         "Hỏi ngày 3",
         "P[3] − P[2] = 13 − 11",
         "2",
         "2"
        ]
       ]
      },
      "variant": "Thêm câu hỏi: đoạn 3 ngày liên tiếp nào bán nhiều nhất? Dùng P trừ nhau cho từng đoạn 3 ngày (nối sang cửa sổ trượt 1.11). Nếu số liệu ngày bị sửa liên tục, bảng P phải lập lại — khi đó cây Fenwick 7.11 hợp hơn."
     },
     "scenario": "Quầy sách ghi số sách bán mỗi ngày trong 6 ngày: 4, 7, 2, 9, 5, 8. Cô chủ hỏi liên tục: tổng ngày 2 đến 4? tổng cả tuần? chỉ ngày 3? Cộng lại từng đoạn mỗi lần rất lâu. Em lập bảng tổng tiền tố P, trong đó P[k] là tổng k ngày đầu. Tổng ngày l đến r bằng P[r] trừ P[l − 1]: phần đầu thừa bị trừ đi, còn đúng đoạn cần hỏi.",
     "slug": "tong-tien-to",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Tổng tiền tố là kĩ thuật Bảng A dùng cho mọi bài hỏi tổng đoạn nhiều truy vấn."
      },
      {
       "bang": "M1",
       "why": "Cộng dồn và trừ phần thừa là lập luận số học đẹp, kiểm chứng được bằng cộng trực tiếp."
      }
     ],
     "title": "Tổng tiền tố — hỏi tổng đoạn trong một phép trừ"
    },
    {
     "code": "1.11",
     "exercises": [
      {
       "hint": "Cửa sổ đầu 8; trượt: 8 − 6 + 9 = 11; trượt: 11 − 2 + 4 = 13. Lớn nhất 13 ở hai số cuối.",
       "level": "Dễ",
       "task": "Tính các tổng cửa sổ k = 2 cho dãy [6, 2, 9, 4] bằng cách trượt, chỉ cộng đầy đủ cửa sổ đầu."
      },
      {
       "hint": "Các tổng cửa sổ: 25, 24, 26, 27, 22; lớn nhất 27 ở ngày 4–7 (9 + 2 + 10 + 6).",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm 4 ngày liên tiếp bán nhiều nhất trong [3, 8, 5, 9, 2, 10, 6, 4]."
      },
      {
       "hint": "Cộng lại: khoảng 9 901 cửa sổ × 100 = 990 100 phép cộng. Trượt: 100 phép đầu + 9 900 × 2 = 19 900 thao tác, ít hơn khoảng 50 lần.",
       "level": "Nâng cao",
       "task": "Với n = 10 000 và k = 100, so sánh số phép cộng của cách cộng lại từng cửa sổ với cửa sổ trượt."
      },
      {
       "hint": "Trung bình = tong / k với k cố định, nên so sánh tổng là đủ; chỉ chia một lần cho cửa sổ thắng. Thứ tự không đổi khi chia mọi số cho cùng một số dương.",
       "level": "Chuyên sâu",
       "task": "Thiết kế cửa sổ trượt tìm đoạn k ngày có trung bình cao nhất, và giải thích vì sao không cần chia cho k ở mỗi cửa sổ."
      }
     ],
     "goal": "Trượt một cửa sổ độ dài cố định qua dãy, mỗi bước chỉ cộng phần tử mới vào và trừ phần tử rời đi, để tìm đoạn liên tiếp độ dài k có tổng lớn nhất.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.10",
      "3.7",
      "1.9",
      "6.6"
     ],
     "misconception": {
      "right": "Hai cửa sổ kề nhau dùng chung k − 1 phần tử. Cập nhật bằng một phép trừ và một phép cộng là đủ, tổng chi phí O(n) thay vì O(n × k).",
      "wrong": "Mỗi vị trí cửa sổ phải cộng lại toàn bộ k phần tử trong cửa sổ."
     },
     "model": "slidingWindow",
     "predict": {
      "answer": 0,
      "explain": "Tổng mới = 18 − 5 + 12 = 25, đúng bằng 9 + 4 + 12. Chỉ hai phép tính thay vì cộng lại ba số.",
      "options": [
       "25",
       "30 (cộng thêm 12 vào 18)",
       "13 (trừ 5 khỏi 18)"
      ],
      "q": "Cửa sổ 3 ngày đầu có tổng 5 + 9 + 4 = 18. Trượt sang phải một ngày (bỏ 5, thêm 12), tổng mới là?"
     },
     "sample": {
      "formula": "Tổng cửa sổ đầu cộng k số; mỗi bước trượt tốn 1 trừ + 1 cộng. Có n − k + 1 cửa sổ: tổng O(n) thay vì O(n × k) nếu cộng lại từng cửa sổ.",
      "frames": [
       {
        "caption": "Tổng cửa sổ đầu = 5 + 9 + 4 = 18.",
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         5,
         9,
         4,
         12,
         7,
         11,
         6
        ],
        "label": "Hình A — Cửa sổ đầu tiên: ngày 1–3",
        "pointers": {
         "cửa sổ": 1
        },
        "type": "array"
       },
       {
        "caption": "Tổng mới = 18 − 5 + 12 = 25 (ngày 2–4).",
        "dim": [
         0
        ],
        "hi": [
         1,
         2,
         3
        ],
        "items": [
         5,
         9,
         4,
         12,
         7,
         11,
         6
        ],
        "label": "Hình B — Trượt một bước: bỏ 5, thêm 12",
        "pointers": {
         "cửa sổ": 2
        },
        "type": "array"
       },
       {
        "caption": "Qua các tổng 23 rồi 30: 12 + 7 + 11 = 30 là cao nhất tạm thời.",
        "dim": [
         0,
         1,
         2
        ],
        "hi": [
         3,
         4,
         5
        ],
        "items": [
         5,
         9,
         4,
         12,
         7,
         11,
         6
        ],
        "label": "Hình C — Cửa sổ ngày 4–6 đạt 30",
        "pointers": {
         "cửa sổ": 4
        },
        "type": "array"
       },
       {
        "caption": "Cửa sổ cuối ngày 5–7 được 24. Lớn nhất là 30 ở ngày 4–6.",
        "done": [
         3
        ],
        "items": [
         18,
         25,
         23,
         30,
         24
        ],
        "label": "Hình Z — Năm tổng cửa sổ, lớn nhất 30",
        "labels": [
         "1–3",
         "2–4",
         "3–5",
         "4–6",
         "5–7"
        ],
        "type": "bars"
       }
      ],
      "input": "ban = [5, 9, 4, 12, 7, 11, 6], k = 3",
      "output": "Tổng các cửa sổ: [18, 25, 23, 30, 24]\nLớn nhất: 30 ở ngày 4-6",
      "problem": "Số ly bán 7 ngày là 5, 9, 4, 12, 7, 11, 6. Tìm 3 ngày liên tiếp có tổng lớn nhất bằng cửa sổ trượt.",
      "proof": "Hai cửa sổ kề nhau chỉ khác nhau ở phần tử rời đi và phần tử bước vào, k − 1 phần tử giữa giữ nguyên, nên tổng mới = tong cũ − rời + vào là chính xác. Kiểm chứng năm cửa sổ: 18, 25, 23, 30, 24; lớn nhất 30 ở ngày 4–6 (12 + 7 + 11).",
      "pseudo": "tong ← tổng k phần tử đầu\nlon_nhat ← tong\nLẶP i từ k đến cuối dãy:\n    tổng ← tổng − a[i − k] + a[i]\n    lon_nhat ← lớn hơn trong hai số",
      "python": "ban = [5, 9, 4, 12, 7, 11, 6]\nk = 3\ntong = sum(ban[:k])\ncac_tong = [tong]\nlon_nhat = tong\nvi_tri = 0\nfor i in range(k, len(ban)):\n    tong = tong - ban[i - k] + ban[i]\n    cac_tong.append(tong)\n    if tong > lon_nhat:\n        lon_nhat = tong\n        vi_tri = i - k + 1\nprint(\"Tổng các cửa sổ:\", cac_tong)\nprint(\"Lớn nhất:\", lon_nhat, \"ở ngày\", str(vi_tri + 1) + \"-\" + str(vi_tri + k))",
      "scratch": "khi bấm cờ xanh\nđặt [tổng cửa sổ v] thành ((mục (1) của [bán v]) + (mục (2) của [bán v]) + (mục (3) của [bán v]))\nđặt [lớn nhất v] thành (tổng cửa sổ)\nđặt [i v] thành (4)\nlặp lại (4) lần\n  đặt [tổng cửa sổ v] thành ((tổng cửa sổ) - (mục ((i) - (3)) của [bán v]) + (mục (i) của [bán v]))\n  nếu <(tổng cửa sổ) > (lớn nhất)> thì\n    đặt [lớn nhất v] thành (tổng cửa sổ)\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Cửa sổ",
        "Cập nhật",
        "Tổng",
        "Lớn nhất tạm thời"
       ],
       "rows": [
        [
         "Ngày 1–3",
         "5 + 9 + 4",
         "18",
         "18"
        ],
        [
         "Ngày 2–4",
         "18 − 5 + 12",
         "25",
         "25"
        ],
        [
         "Ngày 3–5",
         "25 − 9 + 7",
         "23",
         "25"
        ],
        [
         "Ngày 4–6",
         "23 − 4 + 11",
         "30",
         "30"
        ],
        [
         "Ngày 5–7",
         "30 − 12 + 6",
         "24",
         "30"
        ]
       ]
      },
      "variant": "Đổi k thành 2 hoặc 4 và dự đoán số cửa sổ trước khi chạy. Biến thể khó hơn: cửa sổ độ dài thay đổi để tổng không vượt một mức cho trước — lúc đó hai con trỏ cùng tiến (nối nút 3.7)."
     },
     "scenario": "Một quầy nước ghi số ly bán 7 ngày: 5, 9, 4, 12, 7, 11, 6. Chủ quầy muốn biết 3 ngày liên tiếp nào bán chạy nhất để chuẩn bị nguyên liệu. Cộng lại cả 3 ngày cho từng vị trí là thừa: khi cửa sổ trượt sang phải một ngày, chỉ một ngày rời đi và một ngày mới bước vào, nên tổng mới bằng tổng cũ trừ ngày rời cộng ngày vào.",
     "slug": "cua-so-truot",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Cửa sổ trượt là kĩ thuật Bảng A cho bài đoạn liên tiếp độ dài cố định."
      },
      {
       "bang": "M1",
       "why": "Nhận ra phần dùng chung giữa hai cửa sổ kề nhau là tư duy tối ưu đếm bước."
      }
     ],
     "title": "Cửa sổ trượt — tổng k ngày liên tiếp lớn nhất"
    },
    {
     "code": "1.12",
     "exercises": [
      {
       "hint": "Chờ tiền → Đã đủ tiền (nhận đủ tiền), Đã đủ tiền → Đang rót nước (bấm nút), Đang rót nước → Chờ tiền (rót xong). Không có cạnh Chờ tiền → Đang rót nước.",
       "level": "Dễ",
       "task": "Vẽ sơ đồ trạng thái cho máy bán nước: Chờ tiền, Đã đủ tiền, Đang rót nước. Liệt kê các cạnh hợp lệ."
      },
      {
       "hint": "Dùng từ điển chuyển đổi theo (trạng thái, sự kiện); sự kiện không có cạnh thì giữ nguyên trạng thái và báo không hợp lệ.",
       "level": "Trung bình",
       "task": "Viết chương trình Python mô phỏng nhân vật trò chơi điện tử với trạng thái Đứng, Chạy, Nhảy và các chuyển đổi hợp lệ, in dãy trạng thái sau 5 sự kiện cho trước."
      },
      {
       "hint": "Xe đang chạy không kịp dừng. Trong code, trạng thái tiếp theo chỉ lấy từ bảng chuyển đổi, nên dù bộ đếm hay nút bấm có lỗi, Xanh vẫn chỉ sang được Vàng.",
       "level": "Nâng cao",
       "task": "Vì sao đèn Xanh → Đỏ trực tiếp là nguy hiểm, và máy trạng thái ngăn điều đó bằng cơ chế nào trong code?"
      },
      {
       "hint": "Ngoài tầng hiện tại cần hướng di chuyển và tập tầng đang chờ; chỉ nhớ tầng sẽ làm thang máy đổi hướng liên tục và bỏ sót người gọi.",
       "level": "Chuyên sâu",
       "task": "Thiết kế máy trạng thái cho thang máy 3 tầng có nút gọi ở mỗi tầng. Trạng thái cần nhớ những gì ngoài tầng hiện tại?"
      }
     ],
     "goal": "Mô hình một hệ thống bằng tập trạng thái và các chuyển đổi hợp lệ, để chương trình không bao giờ rơi vào trạng thái vô lí như đèn xanh nhảy thẳng sang đỏ.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.2",
      "1.3",
      "5.1",
      "7.2"
     ],
     "misconception": {
      "right": "Thứ tự chuyển đổi là luật an toàn của hệ thống: chỉ các cạnh trong sơ đồ mới hợp lệ, mọi chuyển đổi khác bị từ chối. Chính ràng buộc này làm chương trình đáng tin.",
      "wrong": "Máy trạng thái chỉ là vòng lặp đổi màu, thứ tự nào cũng được miễn là đủ ba màu."
     },
     "model": "stateMachine",
     "predict": {
      "answer": 0,
      "explain": "Cạnh hợp lệ duy nhất từ Xanh là sang Vàng để báo xe sắp dừng. Xanh → Đỏ không có trong sơ đồ chuyển đổi nên chương trình không cho phép.",
      "options": [
       "Vàng",
       "Đỏ ngay lập tức",
       "Tắt đèn"
      ],
      "q": "Đèn đang Xanh, bộ đếm hết 30 giây. Trạng thái tiếp theo hợp lệ là gì?"
     },
     "sample": {
      "formula": "Một chu trình = 30 + 3 + 25 = 58 giây. Máy có 3 trạng thái và 3 chuyển đổi hợp lệ; kiểm tra một chuyển đổi là tra bảng O(1).",
      "frames": [
       {
        "caption": "Mỗi trạng thái chỉ có một cạnh ra: Xanh → Vàng → Đỏ → Xanh.",
        "edges": [
         [
          "Xanh",
          "Vàng",
          "30s"
         ],
         [
          "Vàng",
          "Do",
          "3s"
         ],
         [
          "Do",
          "Xanh",
          "25s"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình A — Ba trạng thái, ba cạnh hợp lệ",
        "nodes": [
         {
          "id": "Xanh",
          "label": "Xanh",
          "x": 310,
          "y": 70
         },
         {
          "id": "Vàng",
          "label": "Vàng",
          "x": 130,
          "y": 260
         },
         {
          "id": "Do",
          "label": "Do",
          "x": 490,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "activeEdges": [
         [
          "Xanh",
          "Vàng"
         ]
        ],
        "caption": "Sau 30 giây Xanh, đèn chuyển Vàng 3 giây để xe chuẩn bị dừng.",
        "edges": [
         [
          "Xanh",
          "Vàng",
          "30s"
         ],
         [
          "Vàng",
          "Do",
          "3s"
         ],
         [
          "Do",
          "Xanh",
          "25s"
         ]
        ],
        "hi": [
         1
        ],
        "label": "Hình B — Đèn đang Vàng",
        "nodes": [
         {
          "id": "Xanh",
          "label": "Xanh",
          "x": 310,
          "y": 70
         },
         {
          "id": "Vàng",
          "label": "Vàng",
          "x": 130,
          "y": 260
         },
         {
          "id": "Do",
          "label": "Do",
          "x": 490,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "activeEdges": [
         [
          "Vàng",
          "Do"
         ]
        ],
        "caption": "Vàng hết 3 giây chuyển Đỏ 25 giây; không có cạnh tắt nào khác.",
        "edges": [
         [
          "Xanh",
          "Vàng",
          "30s"
         ],
         [
          "Vàng",
          "Do",
          "3s"
         ],
         [
          "Do",
          "Xanh",
          "25s"
         ]
        ],
        "hi": [
         2
        ],
        "label": "Hình C — Đèn đang Đỏ",
        "nodes": [
         {
          "id": "Xanh",
          "label": "Xanh",
          "x": 310,
          "y": 70
         },
         {
          "id": "Vàng",
          "label": "Vàng",
          "x": 130,
          "y": 260
         },
         {
          "id": "Do",
          "label": "Do",
          "x": 490,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "30 + 3 + 25 = 58 giây một vòng. Cạnh Xanh → Đỏ không tồn tại nên bị từ chối.",
        "done": [
         0,
         1,
         2
        ],
        "edges": [
         [
          "Xanh",
          "Vàng",
          "30s"
         ],
         [
          "Vàng",
          "Do",
          "3s"
         ],
         [
          "Do",
          "Xanh",
          "25s"
         ]
        ],
        "label": "Hình Z — Một chu trình 58 giây, Xanh → Đỏ bị cấm",
        "legend": "Chỉ 3 cạnh hợp lệ trong 6 cặp trạng thái có thể nghĩ tới.",
        "nodes": [
         {
          "id": "Xanh",
          "label": "Xanh",
          "x": 310,
          "y": 70
         },
         {
          "id": "Vàng",
          "label": "Vàng",
          "x": 130,
          "y": 260
         },
         {
          "id": "Do",
          "label": "Do",
          "x": 490,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "trang_thai = Xanh, chuyen = {Xanh: Vang, Vang: Do, Do: Xanh}",
      "output": "Xanh -> Vàng -> Đỏ -> Xanh -> Vàng -> Đỏ -> Xanh -> Vàng\nXanh -> Đỏ hợp lệ? False",
      "problem": "Đèn giao thông có ba trạng thái Xanh (30 giây), Vàng (3 giây), Đỏ (25 giây) chuyển vòng tròn. Mô phỏng 7 lần chuyển trạng thái từ Xanh, và kiểm tra chuyển đổi Xanh → Đỏ có hợp lệ không.",
      "proof": "Mô phỏng 7 bước từ Xanh cho dãy Xanh → Vàng → Đỏ → Xanh → Vàng → Đỏ → Xanh → Vàng, đúng các cạnh trong bảng chuyển đổi. Xanh → Đỏ không có trong bảng nên bị từ chối: hệ thống không thể tới trạng thái nguy hiểm đó bằng bất kì dãy thao tác nào.",
      "pseudo": "trang_thai ← Xanh\nLẶP mãi:\n    chờ đúng thời gian của trang_thai\n    trang_thai ← bảng chuyển đổi[trang_thai]",
      "python": "chuyen = {\"Xanh\": \"Vàng\", \"Vàng\": \"Đỏ\", \"Đỏ\": \"Xanh\"}\ntrang_thai = \"Xanh\"\nday = [trang_thai]\nfor _ in range(7):\n    trang_thai = chuyen[trang_thai]\n    day.append(trang_thai)\nprint(\" -> \".join(day))\nprint(\"Xanh -> Đỏ hợp lệ?\", chuyen[\"Xanh\"] == \"Đỏ\")",
      "scratch": "khi bấm cờ xanh\nđặt [trạng thái v] thành [Xanh]\nliên tục\n  nếu <(trạng thái) = [Xanh]> thì\n    đợi (30) giây\n    đặt [trạng thái v] thành [Vàng]\n  nếu <(trạng thái) = [Vàng]> thì\n    đợi (3) giây\n    đặt [trạng thái v] thành [Đỏ]\n  nếu <(trạng thái) = [Đỏ]> thì\n    đợi (25) giây\n    đặt [trạng thái v] thành [Xanh]",
      "table": {
       "head": [
        "Bước",
        "Trạng thái",
        "Giữ trong",
        "Chuyển tới"
       ],
       "rows": [
        [
         "0",
         "Xanh",
         "30 giây",
         "Vàng"
        ],
        [
         "1",
         "Vàng",
         "3 giây",
         "Đỏ"
        ],
        [
         "2",
         "Đỏ",
         "25 giây",
         "Xanh"
        ],
        [
         "3",
         "Xanh",
         "30 giây",
         "Vàng"
        ],
        [
         "4",
         "Vàng",
         "3 giây",
         "Đỏ"
        ],
        [
         "5",
         "Đỏ",
         "25 giây",
         "Xanh"
        ],
        [
         "6",
         "Xanh",
         "30 giây",
         "Vàng"
        ],
        [
         "Kiểm tra",
         "Xanh → Đỏ",
         "không có cạnh",
         "từ chối"
        ]
       ]
      },
      "variant": "Thêm trạng thái Nháy vàng ban đêm và sự kiện bấm nút qua đường: cạnh nào được thêm, trạng thái nào bị cấm vào ban đêm? Vẽ sơ đồ trước khi viết code."
     },
     "scenario": "Đèn giao thông ở ngã tư chỉ có ba trạng thái: Xanh 30 giây, Vàng 3 giây, Đỏ 25 giây, rồi quay lại Xanh. Không bao giờ có chuyện Xanh nhảy thẳng sang Đỏ, vì xe đang chạy cần đèn vàng báo trước. Đây là máy trạng thái: tại mỗi thời điểm hệ thống ở đúng một trạng thái, và chỉ được chuyển theo các cạnh đã định sẵn. Nút bấm qua đường, máy bán nước, nhân vật trò chơi điện tử đứng–chạy–nhảy đều là máy trạng thái.",
     "slug": "may-trang-thai",
     "status": "sau",
     "tht": [
      {
       "bang": "D1",
       "why": "Nhân vật Scratch đứng–chạy–nhảy là máy trạng thái; biến trạng thái tránh hoạt hình chồng chéo."
      },
      {
       "bang": "A",
       "why": "Bảng chuyển đổi bằng từ điển và kiểm tra hợp lệ là bài Python gọn, rõ ràng."
      }
     ],
     "title": "Máy trạng thái — đèn giao thông và trạng thái hợp lệ"
    },
    {
     "code": "1.13",
     "exercises": [
      {
       "hint": "Câu mọi phải xét cả 4 số mới kết luận đúng; câu tồn tại dừng ở số thứ tư (9), cũng 4 số. Dừng sớm không phải lúc nào cũng tiết kiệm.",
       "level": "Dễ",
       "task": "Với dãy [6, 8, 5, 9], cần xét mấy số để trả lời mọi số có từ 5 trở lên không, và có số nào từ 9 trở lên không?"
      },
      {
       "hint": "Dừng ở số đầu tiên không chia hết cho 3; nếu xét hết mà không gặp thì đáp án đúng.",
       "level": "Trung bình",
       "task": "Viết chương trình Python kiểm tra mọi số trong một dãy có chia hết cho 3 không, in số phần tử đã xét."
      },
      {
       "hint": "Đếm luôn xét n phần tử. Dừng sớm xét 1 phần tử nếu phản ví dụ ở đầu. Đáp án như nhau, chi phí chênh nhau tới n lần.",
       "level": "Nâng cao",
       "task": "Một bạn kiểm tra câu mọi bằng cách đếm số phần tử thỏa điều kiện rồi so với n. So sánh chi phí với dừng sớm khi phản ví dụ nằm ở đầu dãy rất dài."
      },
      {
       "hint": "Nếu có phần tử không thỏa P thì câu mọi sai; ngược lại câu mọi sai nghĩa là có phần tử không thỏa. Viết một hàm ton_tai rồi suy ra moi bằng phủ định.",
       "level": "Chuyên sâu",
       "task": "Chứng minh: mọi phần tử thỏa P khi và chỉ khi không tồn tại phần tử không thỏa P. Dùng điều này viết lại một trong hai vòng lặp của bài mẫu."
      }
     ],
     "goal": "Trả lời hai câu hỏi mọi phần tử có thỏa điều kiện không và có tồn tại phần tử thỏa không, dừng ngay khi một phản ví dụ hoặc một ví dụ quyết định đáp án.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "1.2",
      "1.3",
      "3.1",
      "1.6"
     ],
     "misconception": {
      "right": "Một phản ví dụ bác bỏ câu mọi, một ví dụ chứng minh câu tồn tại — đó là logic chặt chẽ. Chỉ khi chưa gặp yếu tố quyết định mới phải xét tiếp.",
      "wrong": "Phải xét hết mọi phần tử mới được kết luận, dừng sớm là làm ẩu."
     },
     "model": "allAny",
     "predict": {
      "answer": 0,
      "explain": "Ba điểm đầu đạt chưa kết luận được gì; điểm thứ tư bằng 4 là phản ví dụ quyết định đáp án Không, hai điểm sau không đổi được kết luận.",
      "options": [
       "4 điểm (dừng ở điểm 4)",
       "Cả 6 điểm mới chắc chắn",
       "1 điểm đầu tiên là đủ"
      ],
      "q": "Kiểm tra mọi điểm có từ 5 trở lên không với dãy 8, 7, 9, 4, 10, 6. Cần xét mấy điểm để kết luận?"
     },
     "sample": {
      "formula": "Trường hợp xấu nhất vẫn xét n phần tử (khi đáp án chỉ rõ ở cuối hoặc không có yếu tố quyết định), nhưng thường dừng sớm hơn nhiều. Chi phí O(n) với hằng số nhỏ.",
      "frames": [
       {
        "caption": "Mọi điểm ≥ 5? Có điểm nào ≥ 9?",
        "hi": [
         0
        ],
        "items": [
         8,
         7,
         9,
         4,
         10,
         6
        ],
        "label": "Hình A — Sáu điểm, hai câu hỏi",
        "type": "array"
       },
       {
        "caption": "Xét tới điểm thứ ba là 9: câu có bạn đạt từ 9 trở lên đúng ngay, dừng sau 3 điểm.",
        "dim": [
         3,
         4,
         5
        ],
        "done": [
         0,
         1
        ],
        "hi": [
         2
        ],
        "items": [
         8,
         7,
         9,
         4,
         10,
         6
        ],
        "label": "Hình B — Điểm 9 trả lời câu tồn tại",
        "type": "array"
       },
       {
        "caption": "Điểm thứ tư bằng 4 nhỏ hơn 5: câu mọi bạn đạt sai ngay, dừng sau 4 điểm.",
        "dim": [
         4,
         5
        ],
        "done": [
         0,
         1,
         2
        ],
        "hi": [
         3
        ],
        "items": [
         8,
         7,
         9,
         4,
         10,
         6
        ],
        "label": "Hình C — Điểm 4 bác bỏ câu mọi",
        "type": "array"
       },
       {
        "caption": "Hai câu chỉ xét 4 + 3 = 7 điểm thay vì 12 điểm nếu xét hết cả hai lần.",
        "done": [
         0,
         1
        ],
        "items": [
         4,
         3,
         12
        ],
        "label": "Hình Z — Dừng sớm tiết kiệm 5 lượt xét",
        "labels": [
         "câu mọi",
         "câu tồn tại",
         "xét hết 2 câu"
        ],
        "type": "bars"
       }
      ],
      "input": "điểm = [8, 7, 9, 4, 10, 6]",
      "output": "Mọi bạn đạt từ 5: False, xét 4 điểm\nCó bạn đạt từ 9: True, xét 3 điểm",
      "problem": "Điểm của 6 bạn là 8, 7, 9, 4, 10, 6. Trả lời: mọi bạn có đạt từ 5 trở lên không? Có bạn nào đạt từ 9 trở lên không? Đếm số điểm phải xét cho mỗi câu.",
      "proof": "Câu mọi sai vì tồn tại phản ví dụ 4 < 5; các điểm còn lại không thể xóa phản ví dụ này. Câu tồn tại đúng vì có ví dụ 9 ≥ 9. Hai kết luận đã được chứng minh tại thời điểm dừng, không cần xét thêm.",
      "pseudo": "moi_dat ← Đúng\nLẶP QUA từng điểm d:\n    NẾU d < 5: moi_dat ← Sai; DỪNG vòng lặp\nco_gioi ← Sai\nLẶP QUA từng điểm d:\n    NẾU d ≥ 9: co_gioi ← Đúng; DỪNG vòng lặp",
      "python": "điểm = [8, 7, 9, 4, 10, 6]\nmoi_dat = True\nxét_1 = 0\nfor d in điểm:\n    xét_1 = xét_1 + 1\n    if d < 5:\n        moi_dat = False\n        break\nco_gioi = False\nxét_2 = 0\nfor d in điểm:\n    xét_2 = xét_2 + 1\n    if d >= 9:\n        co_gioi = True\n        break\nprint(\"Mọi bạn đạt từ 5:\", str(moi_dat) + \", xét\", xét_1, \"điểm\")\nprint(\"Có bạn đạt từ 9:\", str(co_gioi) + \", xét\", xét_2, \"điểm\")",
      "scratch": "khi bấm cờ xanh\nđặt [mọi đạt v] thành [đúng]\nđặt [i v] thành (1)\nlặp lại (độ dài của [điểm v]) lần\n  nếu <(mục (i) của [điểm v]) < (5)> thì\n    đặt [mọi đạt v] thành [sai]\n    dừng [vòng lặp này v]\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Câu hỏi",
        "Yếu tố quyết định",
        "Số điểm đã xét",
        "Đáp án"
       ],
       "rows": [
        [
         "Mọi điểm ≥ 5?",
         "Điểm 4 ở vị trí 4 (phản ví dụ)",
         "4",
         "Sai"
        ],
        [
         "Có điểm ≥ 9?",
         "Điểm 9 ở vị trí 3 (ví dụ)",
         "3",
         "Đúng"
        ],
        [
         "Nếu xét hết",
         "Không dừng sớm",
         "6 + 6 = 12",
         "Cùng đáp án"
        ]
       ]
      },
      "variant": "Đổi điều kiện: mọi số đều chẵn? Có số chia hết cho 7? Nhận ra hai câu là phủ định của nhau: mọi thỏa P tương đương không tồn tại phần tử không thỏa P."
     },
     "scenario": "Cô giáo kiểm tra điểm của 6 bạn: 8, 7, 9, 4, 10, 6. Câu hỏi một: mọi bạn có đạt từ 5 trở lên không? Gặp bạn 4 điểm ở vị trí thứ tư là đủ kết luận không, khỏi xét hai bạn còn lại. Câu hỏi hai: có bạn nào đạt từ 9 trở lên không? Gặp bạn 9 điểm ở vị trí thứ ba là đủ kết luận có. Dừng sớm khi đáp án đã rõ tiết kiệm bước, nhất là khi dữ liệu rất lớn.",
     "slug": "moi-va-ton-tai",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp có break dừng sớm và đếm bước xét là dạng bài Bảng A rất thường gặp."
      },
      {
       "bang": "M1",
       "why": "Phản ví dụ bác bỏ câu mọi, ví dụ chứng minh câu tồn tại là logic toán học cốt lõi."
      }
     ],
     "title": "Mọi và tồn tại — dừng sớm khi đã rõ đáp án"
    }
   ],
   "slug": "tu-duy-thuat-toan",
   "status": "sau",
   "tag": "Nơi mọi chương trình bắt đầu"
  },
  {
   "color": "#e11d48",
   "desc": "Nổi bọt, chọn, chèn, trộn, chia trục, vun đống, cơ số, vỏ sò, mạng so sánh và chọn phần tử thứ k: nhìn thấy chi phí của từng cách sắp xếp lớn lên theo dữ liệu.",
   "id": 2,
   "name": "Sắp xếp",
   "nodes": [
    {
     "code": "2.1",
     "exercises": [
      {
       "hint": "Lượt 1: 3>1 đổi, 3>2 đổi → [1, 2, 3]; lượt 2 kiểm tra cặp 1–2.",
       "level": "Dễ",
       "task": "Chạy tay nổi bọt trên [3, 1, 2]: viết dãy sau mỗi lượt và đếm số đổi chỗ."
      },
      {
       "hint": "9+8+...+1 = 45; vòng lặp chạy đủ mọi cặp kề bất kể giá trị.",
       "level": "Trung bình",
       "task": "Dãy 10 phần tử chạy nổi bọt gốc (không cờ dừng sớm) cần bao nhiêu lần so sánh? Vì sao không phụ thuộc dãy cụ thể?"
      },
      {
       "hint": "Dãy giảm dần [8,7,6,5,4,3,2,1]: mọi so sánh đều đổi chỗ, 28 lần — bằng số cặp nghịch thế.",
       "level": "Nâng cao",
       "task": "Tìm dãy 8 số khiến nổi bọt đổi chỗ nhiều nhất có thể và tính số đổi chỗ đó."
      },
      {
       "hint": "Mỗi lần đổi hai phần tử kề sai thứ tự làm giảm đúng 1 nghịch thế; dãy có thứ tự có 0 nghịch thế.",
       "level": "Chuyên sâu",
       "task": "Chứng minh số lần đổi chỗ của nổi bọt luôn bằng số cặp nghịch thế của dãy ban đầu, và suy ra đổi chỗ không bao giờ vượt quá n(n−1)/2."
      }
     ],
     "goal": "Hiểu cách so sánh hai phần tử kề nhau và đổi chỗ khi sai thứ tự; sau mỗi lượt, phần tử lớn nhất còn lại chắc chắn nằm ở cuối đoạn chưa sắp xếp.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "2.2",
      "2.3",
      "2.6"
     ],
     "misconception": {
      "right": "Trong một lượt quét trái→phải, một số nhỏ chỉ dịch trái được một vị trí (vì sau khi đổi chỗ, lượt quét đã đi qua nó), trong khi số lớn nhất dịch phải liên tục tới cuối. Muốn 1 từ vị trí thứ tư về đầu cần ba lượt.",
      "wrong": "Số nhỏ nhất sẽ về đầu hàng ngay sau lượt đầu tiên."
     },
     "model": "bubble",
     "predict": {
      "answer": 1,
      "explain": "8 lớn hơn mọi số kề nó, nên mỗi lần được so sánh nó lại đổi chỗ sang phải một bước và không bao giờ bị đẩy ngược lại. Sau một lượt quét, 8 nằm ở cuối. Số 1 chỉ dịch trái tối đa một bước trong một lượt.",
      "options": [
       "Số 1, vì nó nhỏ nhất nên chạy về đầu",
       "Số 8, vì mỗi lần so sánh nó đều thắng và dịch phải một bước",
       "Số 5, vì nó đứng đầu hàng"
      ],
      "q": "Sau lượt quét đầu tiên từ trái sang phải, số nào chắc chắn đã ở đúng vị trí cuối cùng?"
     },
     "sample": {
      "formula": "Số so sánh = 7+6+5+4+3+2+1 = n(n−1)/2 = 28 với n = 8, vì lượt thứ i chỉ còn n−i phần tử chưa chốt nên có n−i−1 cặp kề. Độ phức tạp O(n²): gấp đôi số phần tử thì số so sánh tăng gần gấp bốn.",
      "frames": [
       {
        "caption": "So sánh cặp đầu tiên 5 và 2: 5 > 2 nên đổi chỗ. Cột cao dần bị đẩy sang phải.",
        "hi": [
         0,
         1
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Dãy ban đầu",
        "type": "bars"
       },
       {
        "caption": "Hết lượt 1 (7 so sánh, 6 đổi chỗ): số 8 đã nổi tới cuối và được chốt, không cần xét nữa.",
        "hi": [
         7
        ],
        "items": [
         2,
         5,
         1,
         7,
         3,
         6,
         4,
         8
        ],
        "label": "Hình B — Sau lượt 1",
        "type": "bars"
       },
       {
        "caption": "Sau 3 lượt, ba số lớn nhất 6, 7, 8 đã chốt ở cuối; chỉ còn cặp 5–4 sai thứ tự ở giữa.",
        "hi": [
         3,
         4
        ],
        "items": [
         1,
         2,
         3,
         5,
         4,
         6,
         7,
         8
        ],
        "label": "Hình C — Sau lượt 3",
        "type": "bars"
       },
       {
        "caption": "Dãy tăng dần hoàn chỉnh. Các lượt 5, 6, 7 không đổi chỗ lần nào nhưng thuật toán gốc vẫn so sánh để kiểm tra.",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình Z — Đã sắp xếp",
        "type": "bars"
       }
      ],
      "input": "[5, 2, 8, 1, 7, 3, 6, 4]",
      "output": "[1, 2, 3, 4, 5, 6, 7, 8]\nSo sánh: 28 | Đổi chỗ: 14",
      "problem": "Sắp xếp tăng dần dãy [5, 2, 8, 1, 7, 3, 6, 4] bằng thuật toán nổi bọt: quét trái sang phải, hai số kề nhau sai thứ tự (trái > phải) thì đổi chỗ; lặp lại trên đoạn chưa chốt ở cuối.",
      "proof": "Bất biến: sau lượt i, i phần tử lớn nhất đã nằm đúng thứ tự ở cuối dãy. Đúng ở lượt 1 vì phần tử lớn nhất thắng mọi cặp kề và trôi tới cuối; giả sử đúng sau lượt i, lượt i+1 đưa phần tử lớn nhất của đoạn còn lại tới ngay trước đoạn đã chốt. Sau n−1 lượt, toàn dãy tăng dần.",
      "pseudo": "1. Lặp i từ 0 đến n−2:\n2.   Lặp j từ 0 đến n−2−i:\n3.     Nếu a[j] > a[j+1] thì đổi chỗ a[j] và a[j+1].\n4. Sau mỗi lượt i, phần tử cuối đoạn chưa chốt đã đúng chỗ.",
      "python": "a = [5, 2, 8, 1, 7, 3, 6, 4]\nso_sanh = 0\ndoi_cho = 0\nn = len(a)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        so_sanh += 1\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\n            doi_cho += 1\nprint(a)\nprint(\"So sánh:\", so_sanh, \"| Đổi chỗ:\", doi_cho)",
      "scratch": "Khi bấm cờ xanh: tạo danh sách «day» chứa 5, 2, 8, 1, 7, 3, 6, 4; biến i = 1. Lặp lại (độ dài dày − 1) lần: đặt j = 1; lặp lại (độ dài dày − i) lần: nếu mục j của dày > mục (j+1) của dày thì dùng biến tạm để thay thế mục j bằng mục (j+1), rồi thay thế mục (j+1) bằng biến tạm; tăng j thêm 1. Tăng i thêm 1. (Danh sách Scratch đếm từ 1, khác Python đếm từ 0.)",
      "table": {
       "head": [
        "Lượt",
        "So sánh",
        "Đổi chỗ",
        "Dãy sau lượt"
       ],
       "rows": [
        [
         "1",
         "7",
         "6",
         "[2, 5, 1, 7, 3, 6, 4, 8]"
        ],
        [
         "2",
         "6",
         "4",
         "[2, 1, 5, 3, 6, 4, 7, 8]"
        ],
        [
         "3",
         "5",
         "3",
         "[1, 2, 3, 5, 4, 6, 7, 8]"
        ],
        [
         "4",
         "4",
         "1",
         "[1, 2, 3, 4, 5, 6, 7, 8]"
        ],
        [
         "5–7",
         "3+2+1",
         "0",
         "Không đổi (đã có thứ tự)"
        ],
        [
         "Tổng",
         "28",
         "14",
         "[1, 2, 3, 4, 5, 6, 7, 8]"
        ]
       ]
      },
      "variant": "Bản cải tiến gắn cờ «đã đổi chỗ»: một lượt không đổi chỗ lần nào thì dừng ngay. Với dãy mẫu, dãy đã có thứ tự sau lượt 4, lượt 5 kiểm tra (3 so sánh, 0 đổi chỗ) rồi dừng: chỉ 7+6+5+4+3 = 25 so sánh thay vì 28. Với dãy đã sắp xếp sẵn, bản cải tiến chỉ tốn n−1 = 7 so sánh."
     },
     "scenario": "Tám bạn cầm thẻ số 5, 2, 8, 1, 7, 3, 6, 4 đứng thành hàng. Chỉ được đổi chỗ hai bạn đứng cạnh nhau khi bạn bên trái cầm số lớn hơn bạn bên phải. Làm sao để cả hàng tăng dần mà không ai phải nhảy cóc?",
     "slug": "noi-bot",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Hai vòng lặp lồng nhau và phép đổi chỗ là bài luyện tư duy/code Python điển hình: đếm số lần so sánh bằng công thức tổng 7+6+...+1."
      },
      {
       "bang": "D1",
       "why": "Dựng hoạt cảnh cột số đổi chỗ trong Scratch rất trực quan: nhân vật/cột kề nhau hoán đổi vị trí khi sai thứ tự."
      }
     ],
     "title": "Nổi bọt — phần tử lớn nhất nổi lên cuối"
    },
    {
     "code": "2.2",
     "exercises": [
      {
       "hint": "Vòng 1 đổi 4–1: [1,2,3,4]; hai vòng sau không đổi chỗ.",
       "level": "Dễ",
       "task": "Chạy tay thuật toán chọn trên [4, 2, 3, 1], ghi dãy sau mỗi vòng."
      },
      {
       "hint": "Mỗi vòng vẫn phải quét hết đoạn còn lại để khẳng định phần tử đầu là nhỏ nhất.",
       "level": "Trung bình",
       "task": "Vì sao thuật toán chọn trên dãy đã sắp xếp [1..8] vẫn tốn 28 so sánh nhưng 0 đổi chỗ?"
      },
      {
       "hint": "Nổi bọt: 28 + 14×10 = 168. Chọn: 28 + 6×10 = 88. Chọn rẻ hơn khi di chuyển đắt.",
       "level": "Nâng cao",
       "task": "So sánh nổi bọt và chọn trên cùng dãy mẫu: thuật toán nào «rẻ» hơn nếu một lần đổi chỗ tốn gấp 10 lần một lần so sánh?"
      },
      {
       "hint": "Mỗi vòng tối đa 1 đổi chỗ và có n−1 vòng; ví dụ [2,3,4,5,6,7,8,1] đổi chỗ cả 7 vòng.",
       "level": "Chuyên sâu",
       "task": "Chứng minh số đổi chỗ của thuật toán chọn không bao giờ vượt quá n−1, và cho ví dụ dãy 8 số đạt đúng giới hạn đó."
      }
     ],
     "goal": "Hiểu cách quét toàn bộ đoạn chưa sắp xếp để tìm phần tử nhỏ nhất rồi đưa về đầu đoạn; phân biệt được số so sánh (luôn nhiều) với số đổi chỗ (rất ít).",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.1",
      "2.3",
      "2.6"
     ],
     "misconception": {
      "right": "Chọn chỉ đổi chỗ 6 lần so với 14 của nổi bọt, nhưng vẫn phải so sánh đủ 28 lần để tìm số nhỏ nhất từng vòng — kể cả khi dãy đã có thứ tự sẵn. Ít đổi chỗ chỉ có lợi khi chi phí di chuyển dữ liệu rất đắt.",
      "wrong": "Ít đổi chỗ nghĩa là thuật toán chạy nhanh hơn hẳn nổi bọt."
     },
     "model": "selection",
     "predict": {
      "answer": 1,
      "explain": "Thuật toán chọn không đổi chỗ theo cặp kề; nó quét hết dãy tìm số nhỏ nhất là 1 rồi đổi 1 với số đang ở vị trí đầu là 5, được [1, 2, 8, 5, 7, 3, 6, 4].",
      "options": [
       "5 và 2, vì đó là cặp đầu tiên sai thứ tự",
       "5 và 1, vì 1 là số nhỏ nhất toàn dãy và phải về vị trí đầu",
       "8 và 1, vì chúng chênh lệch nhiều nhất"
      ],
      "q": "Ở vòng đầu tiên với dãy [5, 2, 8, 1, 7, 3, 6, 4], thuật toán chọn sẽ đổi chỗ hai số nào?"
     },
     "sample": {
      "formula": "Số so sánh = 7+6+5+4+3+2+1 = n(n−1)/2 = 28, vì vòng i phải so sánh phần tử đầu đoạn với mọi phần tử còn lại để chắc chắn tìm được số nhỏ nhất. Số đổi chỗ tối đa n−1 = 7 (mỗi vòng tối đa một lần), ở dãy mẫu là 6. Độ phức tạp O(n²) do số so sánh chi phối.",
      "frames": [
       {
        "caption": "Quét cả 8 số (7 so sánh) tìm số nhỏ nhất: số 1 ở vị trí thứ tư.",
        "hi": [
         3
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Dãy ban đầu",
        "type": "bars"
       },
       {
        "caption": "Đổi 1 với 5 ở đầu: vị trí đầu tiên đã chốt. Vòng 2 tìm số nhỏ nhất trong 7 số còn lại là 2 — đã đúng chỗ nên không đổi.",
        "hi": [
         0
        ],
        "items": [
         1,
         2,
         8,
         5,
         7,
         3,
         6,
         4
        ],
        "label": "Hình B — Sau vòng 1",
        "type": "bars"
       },
       {
        "caption": "Bốn số nhỏ nhất 1, 2, 3, 4 đã chốt ở đầu theo đúng thứ tự; đoạn còn lại [7, 8, 6, 5] vẫn lộn xộn.",
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         1,
         2,
         3,
         4,
         7,
         8,
         6,
         5
        ],
        "label": "Hình C — Sau vòng 4",
        "type": "bars"
       },
       {
        "caption": "Vòng cuối đổi 7 và 8. Tổng cộng 28 so sánh nhưng chỉ 6 lần đổi chỗ.",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình Z — Đã sắp xếp",
        "type": "bars"
       }
      ],
      "input": "[5, 2, 8, 1, 7, 3, 6, 4]",
      "output": "[1, 2, 3, 4, 5, 6, 7, 8]\nSo sánh: 28 | Đổi chỗ: 6",
      "problem": "Sắp xếp tăng dần dãy [5, 2, 8, 1, 7, 3, 6, 4] bằng thuật toán chọn: mỗi vòng tìm số nhỏ nhất trong đoạn chưa chốt và đổi nó về đầu đoạn đó.",
      "proof": "Bất biến: trước vòng i, i phần tử đầu dãy là i phần tử nhỏ nhất của toàn dãy và đã tăng dần. Vòng i tìm phần tử nhỏ nhất của phần còn lại — chính là phần tử nhỏ thứ i+1 — và đưa về vị trí i, giữ bất biến. Sau n−1 vòng, phần tử cuối tự đúng chỗ.",
      "pseudo": "1. Lặp i từ 0 đến n−2:\n2.   Đặt m = i (vị trí số nhỏ nhất tạm thời).\n3.   Lặp j từ i+1 đến n−1: nếu a[j] < a[m] thì m = j.\n4.   Nếu m khác i thì đổi chỗ a[i] và a[m].",
      "python": "a = [5, 2, 8, 1, 7, 3, 6, 4]\nso_sanh = 0\ndoi_cho = 0\nn = len(a)\nfor i in range(n - 1):\n    m = i\n    for j in range(i + 1, n):\n        so_sanh += 1\n        if a[j] < a[m]:\n            m = j\n    if m != i:\n        a[i], a[m] = a[m], a[i]\n        doi_cho += 1\nprint(a)\nprint(\"So sánh:\", so_sanh, \"| Đổi chỗ:\", doi_cho)",
      "scratch": "Khi bấm cờ xanh: tạo danh sách «day» chứa 5, 2, 8, 1, 7, 3, 6, 4; biến i = 1. Lặp lại (độ dài dày − 1) lần: đặt m = i, j = i + 1; lặp lại (độ dài dày − i) lần: nếu mục j của dày < mục m của dày thì đặt m = j; tăng j thêm 1. Nếu m khác i: dùng biến tạm hoán đổi mục i và mục m của day. Tăng i thêm 1.",
      "table": {
       "head": [
        "Vòng",
        "So sánh",
        "Đổi chỗ",
        "Dãy sau vòng"
       ],
       "rows": [
        [
         "1 (chọn 1)",
         "7",
         "1",
         "[1, 2, 8, 5, 7, 3, 6, 4]"
        ],
        [
         "2 (chọn 2)",
         "6",
         "0",
         "[1, 2, 8, 5, 7, 3, 6, 4]"
        ],
        [
         "3 (chọn 3)",
         "5",
         "1",
         "[1, 2, 3, 5, 7, 8, 6, 4]"
        ],
        [
         "4 (chọn 4)",
         "4",
         "1",
         "[1, 2, 3, 4, 7, 8, 6, 5]"
        ],
        [
         "5 (chọn 5)",
         "3",
         "1",
         "[1, 2, 3, 4, 5, 8, 6, 7]"
        ],
        [
         "6 (chọn 6)",
         "2",
         "1",
         "[1, 2, 3, 4, 5, 6, 8, 7]"
        ],
        [
         "7 (chọn 7)",
         "1",
         "1",
         "[1, 2, 3, 4, 5, 6, 7, 8]"
        ],
        [
         "Tổng",
         "28",
         "6",
         "—"
        ]
       ]
      },
      "variant": "Biến thể chọn hai đầu: mỗi vòng tìm cả số nhỏ nhất lẫn lớn nhất, chốt hai vị trí cùng lúc, số vòng giảm một nửa nhưng mỗi vòng vẫn quét toàn đoạn nên tổng so sánh chỉ giảm nhẹ (khoảng 3n²/4) — vẫn O(n²). Cẩn thận khi số lớn nhất đang ở đầu đoạn: phải cập nhật vị trí của nó sau khi đổi số nhỏ nhất về đầu."
     },
     "scenario": "Cô giáo xếp 8 bạn theo chiều cao tăng dần để chụp ảnh. Mỗi lần cô nhìn khắp hàng bạn chưa xếp, gọi bạn thấp nhất ra đứng vào vị trí tiếp theo. Cô phải nhìn bao nhiêu lượt, và có bao nhiêu lần hai bạn phải đổi chỗ cho nhau?",
     "slug": "chon-nho-nhat",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bài toán tìm giá trị nhỏ nhất trong đoạn con và hoán đổi là dạng code Python cơ bản; đếm so sánh theo tổng cấp số cộng."
      },
      {
       "bang": "M1",
       "why": "Chứng minh bất biến «đoạn đầu đã chốt gồm các phần tử nhỏ nhất» và tính tổng 7+6+...+1 là toán-logic thuần."
      }
     ],
     "title": "Chọn phần tử nhỏ nhất — chốt từng vị trí từ trái"
    },
    {
     "code": "2.3",
     "exercises": [
      {
       "hint": "Khóa 3: 1 so sánh, 0 dịch. Khóa 1: 2 so sánh, 2 dịch. Tổng 3 và 2.",
       "level": "Dễ",
       "task": "Chạy tay chèn trên [2, 3, 1]: mỗi khóa tốn mấy so sánh, mấy lần dịch?"
      },
      {
       "hint": "Khóa 1 so sánh 1 lần với 8 rồi về đầu; mỗi khóa sau so sánh với 8 (dịch 8 phải) rồi chạm phần tử nhỏ hơn ngay trước nó thì dừng: 1 + 6×2 = 13 so sánh, 7 lần dịch. Nổi bọt gốc vẫn tốn đủ 28 so sánh.",
       "level": "Trung bình",
       "task": "Một dãy 8 số đã có thứ tự trừ số cuối bị đưa lên đầu: [8,1,2,3,4,5,6,7]. Thuật toán chèn tốn bao nhiêu so sánh? So với nổi bọt gốc?"
      },
      {
       "hint": "Không trùng hợp: cả hai đều bằng số cặp nghịch thế của dãy; mỗi lần dịch/đổi kề giảm đúng 1 nghịch thế.",
       "level": "Nâng cao",
       "task": "Vì sao số lần dịch phải của chèn trên dãy mẫu (14) đúng bằng số đổi chỗ của nổi bọt (14)? Có phải trùng hợp?"
      },
      {
       "hint": "Ví dụ dãy gần có thứ tự với vài nghịch thế; số so sánh = nghịch thế + số khóa không về đầu đoạn.",
       "level": "Chuyên sâu",
       "task": "Thiết kế dãy 8 số mà chèn tốn đúng 10 so sánh, rồi kiểm chứng bằng chương trình đếm."
      }
     ],
     "goal": "Hiểu cách giữ một đoạn đầu đã có thứ tự và chèn từng phần tử mới vào đúng vị trí bằng cách dịch các phần tử lớn hơn sang phải; nhận ra thuật toán rất nhanh khi dãy gần như đã có thứ tự.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.1",
      "2.2",
      "2.4"
     ],
     "misconception": {
      "right": "Trên dãy giảm dần [8,7,6,5,4,3,2,1], mỗi lá mới nhỏ hơn mọi lá trên tay nên phải so sánh và dịch tất cả: 28 so sánh, 28 lần dịch — ngang nổi bọt. Chèn chỉ thắng khi dãy gần có thứ tự; trên dãy đã xếp sẵn nó chỉ tốn 7 so sánh.",
      "wrong": "Chèn luôn tốn ít so sánh hơn nổi bọt và chọn trong mọi trường hợp."
     },
     "model": "insertion",
     "predict": {
      "answer": 1,
      "explain": "1 nhỏ hơn cả 8, 5 và 2 nên cả ba số đều dịch phải một ô, tốn 3 so sánh và 3 lần dịch, được đoạn [1, 2, 5, 8].",
      "options": [
       "1 đổi chỗ một lần với 8 rồi dừng",
       "Cả 8, 5, 2 đều dịch phải một ô để 1 về đầu đoạn",
       "1 đứng yên vì đoạn [2, 5, 8] đã có thứ tự"
      ],
      "q": "Khi chèn số 1 (lá thứ tư) vào đoạn đã xếp [2, 5, 8], điều gì xảy ra?"
     },
     "sample": {
      "formula": "Trường hợp xấu nhất (dãy giảm dần): khóa thứ i so sánh với cả i phần tử trước nó, tổng 1+2+...+7 = n(n−1)/2 = 28, độ phức tạp O(n²). Nhưng số so sánh thực tế bằng số lần dịch cộng số lần «chạm phần tử nhỏ hơn rồi dừng», nên dãy càng gần có thứ tự càng ít: dãy mẫu tốn 19, dãy đã xếp sẵn chỉ tốn n−1 = 7.",
      "frames": [
       {
        "caption": "Đoạn đã xếp ban đầu chỉ gồm [5]. Khóa đầu tiên là 2: so sánh 5 > 2 nên dịch 5 phải, chèn 2 vào đầu.",
        "hi": [
         0,
         1
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Dãy ban đầu",
        "type": "bars"
       },
       {
        "caption": "Đã chèn xong 2, 8, 1: đoạn đầu [1, 2, 5, 8] có thứ tự. Riêng lá 1 tốn 3 so sánh và 3 lần dịch.",
        "hi": [
         0
        ],
        "items": [
         1,
         2,
         5,
         8,
         7,
         3,
         6,
         4
        ],
        "label": "Hình B — Sau khi chèn 1",
        "type": "bars"
       },
       {
        "caption": "Chèn 7 (dịch 8), rồi chèn 3 (dịch 8, 7, 5): đoạn [1, 2, 3, 5, 7, 8] đã có thứ tự, còn 6 và 4 chưa xét.",
        "hi": [
         2
        ],
        "items": [
         1,
         2,
         3,
         5,
         7,
         8,
         6,
         4
        ],
        "label": "Hình C — Sau khi chèn 3",
        "type": "bars"
       },
       {
        "caption": "Chèn 6 rồi 4 (dịch 8, 7, 6, 5) hoàn tất dãy. Tổng 19 so sánh — ít hơn 28 của nổi bọt và chọn trên cùng dãy.",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình Z — Đã sắp xếp",
        "type": "bars"
       }
      ],
      "input": "[5, 2, 8, 1, 7, 3, 6, 4]",
      "output": "[1, 2, 3, 4, 5, 6, 7, 8]\nSo sánh: 19 | Dịch phải: 14",
      "problem": "Sắp xếp tăng dần dãy [5, 2, 8, 1, 7, 3, 6, 4] bằng thuật toán chèn: đoạn đầu luôn có thứ tự; lấy phần tử tiếp theo làm «khóa», dịch mọi phần tử lớn hơn khóa sang phải một ô rồi đặt khóa vào ô trống.",
      "proof": "Bất biến: trước khi chèn phần tử ở vị trí i, đoạn a[0..i−1] chứa đúng i phần tử đầu tiên của dãy gốc và đã tăng dần. Dịch mọi phần tử lớn hơn khóa sang phải giữ nguyên thứ tự của chúng và mở đúng ô mà mọi phần tử bên trái đều ≤ khóa ≤ mọi phần tử bên phải, nên đoạn a[0..i] tăng dần. Hết dãy thì toàn bộ đã sắp xếp.",
      "pseudo": "1. Lặp i từ 1 đến n−1:\n2.   Đặt khóa = a[i], j = i−1.\n3.   Trong khi j ≥ 0 và a[j] > khóa: a[j+1] = a[j]; j = j−1.\n4.   Đặt a[j+1] = khóa.",
      "python": "a = [5, 2, 8, 1, 7, 3, 6, 4]\nso_sanh = 0\ndich = 0\nfor i in range(1, len(a)):\n    khoa = a[i]\n    j = i - 1\n    while j >= 0:\n        so_sanh += 1\n        if a[j] > khoa:\n            a[j + 1] = a[j]\n            dich += 1\n            j -= 1\n        else:\n            break\n    a[j + 1] = khoa\nprint(a)\nprint(\"So sánh:\", so_sanh, \"| Dịch phải:\", dich)",
      "scratch": "Khi bấm cờ xanh: tạo danh sách «day» chứa 5, 2, 8, 1, 7, 3, 6, 4; biến i = 2. Lặp lại (độ dài dày − 1) lần: đặt khóa = mục i của day, j = i − 1; lặp lại cho tới khi j < 1 hoặc mục j của dày ≤ khóa: thay thế mục (j+1) của dày bằng mục j; giảm j đi 1. Thay thế mục (j+1) của dày bằng khóa; tăng i thêm 1.",
      "table": {
       "head": [
        "Chèn khóa",
        "So sánh",
        "Dịch phải",
        "Dãy sau khi chèn"
       ],
       "rows": [
        [
         "2",
         "1",
         "1",
         "[2, 5, 8, 1, 7, 3, 6, 4]"
        ],
        [
         "8",
         "1",
         "0",
         "[2, 5, 8, 1, 7, 3, 6, 4]"
        ],
        [
         "1",
         "3",
         "3",
         "[1, 2, 5, 8, 7, 3, 6, 4]"
        ],
        [
         "7",
         "2",
         "1",
         "[1, 2, 5, 7, 8, 3, 6, 4]"
        ],
        [
         "3",
         "4",
         "3",
         "[1, 2, 3, 5, 7, 8, 6, 4]"
        ],
        [
         "6",
         "3",
         "2",
         "[1, 2, 3, 5, 6, 7, 8, 4]"
        ],
        [
         "4",
         "5",
         "4",
         "[1, 2, 3, 4, 5, 6, 7, 8]"
        ],
        [
         "Tổng",
         "19",
         "14",
         "—"
        ]
       ]
      },
      "variant": "Chèn nhị phân: dùng tìm kiếm nhị phân trong đoạn đã xếp để tìm ô chèn, số so sánh giảm xuống khoảng n·log₂n (với n = 8 chỉ khoảng 17 so sánh trong trường hợp xấu nhất), nhưng số lần dịch phải không đổi nên tổng vẫn O(n²) trên danh sách thường. Biến thể này chỉ thật sự thắng khi so sánh đắt hơn di chuyển nhiều."
     },
     "scenario": "Em cầm 8 lá bài số 5, 2, 8, 1, 7, 3, 6, 4 và xếp dần trên tay như khi chơi bài: mỗi lần rút một lá mới, em trượt nó sang trái qua các lá lớn hơn cho tới đúng chỗ. Lá nào phải trượt xa nhất?",
     "slug": "chen-vao-cho",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp while dịch phần tử và chèn khóa là bài code Python kinh điển; đếm so sánh phụ thuộc dữ liệu nên phải chạy thật mới biết."
      },
      {
       "bang": "D1",
       "why": "Hoạt cảnh lá bài trượt vào đúng chỗ trong Scratch rất hợp sáng tạo: nhân vật lá bài di chuyển, các lá khác nhích sang phải."
      }
     ],
     "title": "Chèn vào chỗ — như xếp bài trên tay"
    },
    {
     "code": "2.4",
     "exercises": [
      {
       "hint": "Lấy 1, 2, 3, 4, 7 rồi nối 8: 5 so sánh.",
       "level": "Dễ",
       "task": "Trộn hai dãy đã xếp [2, 4, 7] và [1, 3, 8] bằng tay: ghi thứ tự lấy ra và số so sánh."
      },
      {
       "hint": "4 tầng, mỗi tầng 16 lần ghi, tổng 64 = 16×log₂16.",
       "level": "Trung bình",
       "task": "Dãy 16 phần tử trộn theo tầng: có mấy tầng, mỗi tầng ghi bao nhiêu phần tử, tổng số lần ghi?"
      },
      {
       "hint": "Mỗi so sánh lấy ra một phần tử; phần tử cuối cùng được nối mà không cần so. Đạt m−1 khi hai đoạn xen kẽ nhau tới tận cuối, như bước trộn cuối của dãy mẫu (7 = 8−1).",
       "level": "Nâng cao",
       "task": "Vì sao trộn hai đoạn tổng độ dài m không bao giờ cần quá m−1 so sánh? Khi nào đạt đúng m−1?"
      },
      {
       "hint": "Nổi bọt: 1024×1023/2 ≈ 523.776. Trộn: khoảng 1024×10 = 10.240 lần ghi — ít hơn khoảng 50 lần, và tỉ lệ này còn tăng theo n.",
       "level": "Chuyên sâu",
       "task": "So sánh số so sánh tối đa của trộn và nổi bọt với n = 1024, rồi giải thích vì sao máy tính dùng thuật toán họ n·log n cho dữ liệu lớn."
      }
     ],
     "goal": "Hiểu ý tưởng chia để trị: chia dãy làm đôi, sắp xếp từng nửa, rồi trộn hai dãy đã có thứ tự bằng cách luôn lấy phần tử đầu nhỏ hơn; thấy vì sao cách này nhanh hơn hẳn các thuật toán O(n²).",
     "grades": [
      5
     ],
     "links": [
      "2.3",
      "2.5",
      "2.6"
     ],
     "misconception": {
      "right": "Mỗi tầng trộn chạm mỗi phần tử đúng một lần (n công việc), mà số tầng chỉ là log₂n vì mỗi lần chia đôi: tổng khoảng n·log₂n. Với n = 8: 3 tầng, tối đa 24 lần ghi và chỉ 17 so sánh trên dãy mẫu, so với 28 của nổi bọt — và khoảng cách càng lớn khi n tăng.",
      "wrong": "Chia nhỏ mãi rồi trộn thì tổng công việc cũng tăng gấp đôi mỗi tầng nên không nhanh hơn nổi bọt."
     },
     "model": "mergeSort",
     "predict": {
      "answer": 1,
      "explain": "So hai đầu 1 và 3 lấy 1; so 2 và 3 lấy 2; so 5 và 3 lấy 3; so 5 và 4 lấy 4. Luôn lấy đầu nhỏ hơn vì đầu mỗi nửa là số nhỏ nhất còn lại của nửa đó.",
      "options": [
       "1, 2, 5, 8 — lấy hết nửa trái trước",
       "1, 2, 3, 4 — luôn lấy số đầu nhỏ hơn trong hai nửa",
       "1, 3, 2, 4 — lấy xen kẽ hai nửa"
      ],
      "q": "Hai nửa đã xếp là [1, 2, 5, 8] và [3, 4, 6, 7]. Khi trộn, bốn số đầu tiên được lấy ra theo thứ tự nào?"
     },
     "sample": {
      "formula": "Mỗi tầng trộn ghi mỗi phần tử đúng một lần: n lần ghi mỗi tầng. Chia đôi liên tục cho log₂n tầng (n = 8 → 3 tầng), nên tổng công việc khoảng n·log₂n = 24 lần ghi, độ phức tạp O(n log n). Số so sánh mỗi lần trộn hai đoạn tổng độ dài m tối đa m−1 (phần tử cuối không cần so), dãy mẫu tốn 1+1+3+1+1+3+7 = 17.",
      "frames": [
       {
        "caption": "Chia thành nửa trái [5, 2, 8, 1] và nửa phải [7, 3, 6, 4], rồi tiếp tục chia đôi mỗi nửa.",
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Chia đôi dãy",
        "type": "bars"
       },
       {
        "caption": "Bốn cặp một phần tử được trộn thành [2, 5], [1, 8], [3, 7], [4, 6] — mỗi cặp tốn 1 so sánh.",
        "groupLabels": [
         "cặp 1",
         "cặp 2",
         "cặp 3",
         "cặp 4"
        ],
        "groups": [
         [
          2,
          5
         ],
         [
          1,
          8
         ],
         [
          3,
          7
         ],
         [
          4,
          6
         ]
        ],
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         2,
         5,
         1,
         8,
         3,
         7,
         4,
         6
        ],
        "label": "Hình B — Trộn các cặp",
        "type": "groups"
       },
       {
        "caption": "Trộn [2,5] với [1,8] được [1,2,5,8]; trộn [3,7] với [4,6] được [3,4,6,7]. Bước cuối chỉ cần so hai đầu 1 và 3.",
        "groupLabels": [
         "nửa trái",
         "nửa phải"
        ],
        "groups": [
         [
          1,
          2,
          5,
          8
         ],
         [
          3,
          4,
          6,
          7
         ]
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         1,
         2,
         5,
         8,
         3,
         4,
         6,
         7
        ],
        "label": "Hình C — Hai nửa đã xếp",
        "type": "groups"
       },
       {
        "caption": "Trộn hai nửa tốn 7 so sánh (lấy 1,2,3,4,5,6,7 rồi phần còn lại 8 tự nối vào). Tổng toàn bộ: 17 so sánh.",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình Z — Đã sắp xếp",
        "type": "bars"
       }
      ],
      "input": "[5, 2, 8, 1, 7, 3, 6, 4]",
      "output": "[1, 2, 3, 4, 5, 6, 7, 8]\nSo sánh: 17",
      "problem": "Sắp xếp tăng dần dãy [5, 2, 8, 1, 7, 3, 6, 4] bằng thuật toán trộn: chia đôi tới khi mỗi đoạn còn một phần tử, rồi trộn dần các đoạn kề nhau, luôn lấy phần tử đầu nhỏ hơn của hai đoạn.",
      "proof": "Chứng minh theo quy nạp trên độ dài đoạn: đoạn một phần tử tự có thứ tự. Giả sử hai nửa đã được sắp xếp đúng; khi trộn, đầu mỗi nửa là phần tử nhỏ nhất còn lại của nửa đó, nên phần tử đầu nhỏ hơn trong hai đầu là phần tử nhỏ nhất còn lại của cả đoạn — lấy nó ra trước là đúng. Lặp lại tới hết đoạn cho dãy tăng dần chứa đúng các phần tử ban đầu.",
      "pseudo": "1. Nếu đoạn còn ≤ 1 phần tử: trả về đoạn đó.\n2. Chia đoạn thành nửa trái và nửa phải.\n3. Sắp xếp đệ quy từng nửa.\n4. Trộn: hai con trỏ ở đầu hai nửa; lặp lại việc lấy phần tử đầu nhỏ hơn đưa vào kết quả; nửa nào hết thì nối phần còn lại của nửa kia.",
      "python": "so_sanh = 0\n\ndef tron(a):\n    global so_sanh\n    if len(a) <= 1:\n        return a\n    giua = len(a) // 2\n    trai = tron(a[:giua])\n    phai = tron(a[giua:])\n    ket_qua = []\n    i = j = 0\n    while i < len(trai) and j < len(phai):\n        so_sanh += 1\n        if trai[i] <= phai[j]:\n            ket_qua.append(trai[i])\n            i += 1\n        else:\n            ket_qua.append(phai[j])\n            j += 1\n    return ket_qua + trai[i:] + phai[j:]\n\nprint(tron([5, 2, 8, 1, 7, 3, 6, 4]))\nprint(\"So sánh:\", so_sanh)",
      "scratch": "Scratch không có hàm đệ quy trả về danh sách nên dựng bản trộn theo tầng: khi bấm cờ xanh, tạo danh sách «day» chứa 5, 2, 8, 1, 7, 3, 6, 4 và biến «do_dai_doan» = 1. Lặp lại cho tới khi do_dai_doan ≥ độ dài day: dùng hai biến con trỏ i, j chạy trên hai đoạn kề nhau có độ dài do_dai_doan, luôn thêm mục nhỏ hơn trong hai mục đầu đoạn vào danh sách «tam», hết đoạn thì chép phần còn lại; chép «tam» trở lại «day» rồi nhân đôi do_dai_doan (1 → 2 → 4 → 8).",
      "table": {
       "head": [
        "Bước trộn",
        "So sánh",
        "Kết quả"
       ],
       "rows": [
        [
         "[5] + [2]",
         "1",
         "[2, 5]"
        ],
        [
         "[8] + [1]",
         "1",
         "[1, 8]"
        ],
        [
         "[2, 5] + [1, 8]",
         "3",
         "[1, 2, 5, 8]"
        ],
        [
         "[7] + [3]",
         "1",
         "[3, 7]"
        ],
        [
         "[6] + [4]",
         "1",
         "[4, 6]"
        ],
        [
         "[3, 7] + [4, 6]",
         "3",
         "[3, 4, 6, 7]"
        ],
        [
         "[1, 2, 5, 8] + [3, 4, 6, 7]",
         "7",
         "[1, 2, 3, 4, 5, 6, 7, 8]"
        ],
        [
         "Tổng",
         "17",
         "24 lần ghi (8 phần tử × 3 tầng)"
        ]
       ]
      },
      "variant": "Trộn là thuật toán ổn định (stable): khi hai đầu bằng nhau, lấy phần tử nửa trái trước (dấu ≤) nên các phần tử bằng nhau giữ nguyên thứ tự ban đầu — quan trọng khi sắp xếp học sinh theo điểm mà vẫn giữ thứ tự tên. Đổi lại, trộn cần thêm bộ nhớ phụ cỡ n cho danh sách kết quả, khác nổi bọt/chọn/chèn sửa ngay trên dãy."
     },
     "scenario": "Hai tổ cùng xếp thẻ số: tổ trái giữ 5, 2, 8, 1 và tổ phải giữ 7, 3, 6, 4. Mỗi tổ tự xếp phần của mình, rồi hai tổ cùng trộn thành một hàng chung bằng cách mỗi lần chỉ nhìn hai thẻ đầu hàng của hai tổ. Vì sao chỉ cần nhìn hai thẻ đầu là đủ?",
     "slug": "tron-hai-nua",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đệ quy chia–trộn là bài code Python nâng cao: hàm tự gọi chính nó trên hai nửa và trộn bằng hai con trỏ."
      },
      {
       "bang": "M1",
       "why": "Đếm số tầng log₂n và lập luận mỗi tầng tốn n là toán-logic/chứng minh độ phức tạp điển hình."
      }
     ],
     "title": "Trộn hai nửa — chia để trị"
    },
    {
     "code": "2.5",
     "exercises": [
      {
       "hint": "Dồn 3, 1 về trái: [3, 1, 5, 6], trục 5 ở vị trí thứ ba.",
       "level": "Dễ",
       "task": "Phân hoạch dãy [3, 6, 1, 5] với trục là số cuối 5: viết dãy sau phân hoạch và vị trí của trục."
      },
      {
       "hint": "Đúng k phần tử nhỏ hơn trục nằm bên trái nên trục đứng ở vị trí k+1, chính là chỗ của nó trong dãy đã xếp.",
       "level": "Trung bình",
       "task": "Vì sao sau phân hoạch, trục không bao giờ cần di chuyển nữa dù hai phía chưa có thứ tự?"
      },
      {
       "hint": "Mỗi lần trục là số lớn nhất, phía phải rỗng: 7+6+...+1 = 28 so sánh, 0 đổi chỗ — chậm như nổi bọt.",
       "level": "Nâng cao",
       "task": "Chạy chia trục nhanh (trục = số cuối) trên dãy đã xếp [1, 2, 3, 4, 5, 6, 7, 8]: đếm so sánh và giải thích."
      },
      {
       "hint": "Trung vị của ba số đầu–giữa–cuối: trên dãy đã xếp, đó là phần tử giữa, chia dãy thành hai nửa gần bằng nhau mỗi lần.",
       "level": "Chuyên sâu",
       "task": "Đề xuất cách chọn trục cho dãy gần như đã sắp xếp và chứng minh cách đó tránh được suy biến trên dãy đã xếp sẵn."
      }
     ],
     "goal": "Hiểu cách chọn một phần tử làm trục, phân hoạch dãy thành phần nhỏ hơn trục và phần lớn hơn trục để trục về đúng vị trí cuối cùng, rồi xử lí đệ quy hai phía.",
     "grades": [
      5
     ],
     "links": [
      "2.4",
      "2.6",
      "2.1"
     ],
     "misconception": {
      "right": "Nếu trục luôn là phần tử nhỏ nhất hoặc lớn nhất (ví dụ lấy số cuối của dãy đã sắp xếp sẵn), một phía rỗng và phía kia còn n−1 phần tử: số so sánh thành 7+6+...+1 = 28 với n = 8, tức O(n²) như nổi bọt. Nhanh chỉ khi trục chia dãy khá đều; trên dãy mẫu nó tốn 15 so sánh, ít nhất trong năm thuật toán.",
      "wrong": "Chia trục nhanh luôn nhanh nhất vì tên của nó là «nhanh»."
     },
     "model": "quickSort",
     "predict": {
      "answer": 1,
      "explain": "Phân hoạch chỉ bảo đảm mọi số trái của trục đều nhỏ hơn 4 và mọi số phải đều lớn hơn 4, trục 4 về đúng vị trí thứ tư. Hai phía [2, 1, 3] và [7, 8, 6, 5] vẫn cần sắp xếp tiếp bằng chính cách chia trục.",
      "options": [
       "[1, 2, 3, 4, 5, 6, 7, 8] — sắp xếp xong ngay",
       "Một dãy dạng [2, 1, 3, 4, 7, 8, 6, 5]: trái của 4 toàn số nhỏ hơn, phải toàn số lớn hơn, nhưng hai phía chưa có thứ tự",
       "Dãy không đổi vì 4 đã ở cuối"
      ],
      "q": "Lấy số cuối 4 làm trục cho dãy [5, 2, 8, 1, 7, 3, 6, 4]. Sau lần phân hoạch đầu tiên, dãy trông thế nào?"
     },
     "sample": {
      "formula": "Một lần phân hoạch đoạn dài m tốn đúng m−1 so sánh (mỗi phần tử khác trục so với trục một lần). Nếu trục chia đều, số tầng khoảng log₂n và tổng khoảng n·log₂n — trung bình O(n log n). Nếu trục luôn lệch hẳn một phía, tổng thành (n−1)+(n−2)+...+1 = n(n−1)/2, tức O(n²). Dãy mẫu: 7+2+1+3+2 = 15 so sánh.",
      "frames": [
       {
        "caption": "Lấy số cuối 4 làm trục. Quét các số còn lại: 2, 1, 3 nhỏ hơn trục được dồn sang trái.",
        "hi": [
         7
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Chọn trục 4",
        "type": "bars"
       },
       {
        "caption": "Trục 4 đã ở đúng vị trí thứ tư (7 so sánh, 4 đổi chỗ). Trái là [2, 1, 3], phải là [7, 8, 6, 5] — chưa có thứ tự nhưng không cần trộn qua lại.",
        "hi": [
         3
        ],
        "items": [
         2,
         1,
         3,
         4,
         7,
         8,
         6,
         5
        ],
        "label": "Hình B — Sau phân hoạch đầu",
        "type": "bars"
       },
       {
        "caption": "Đệ quy phía trái xếp xong [1, 2, 3]; phân hoạch phía phải với trục 5 đưa 5 về đúng chỗ, còn [8, 6, 7] chờ trục 7.",
        "hi": [
         4
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         8,
         6,
         7
        ],
        "label": "Hình C — Phía trái xong, trục 5 chốt",
        "type": "bars"
       },
       {
        "caption": "Phân hoạch cuối với trục 7 xếp nốt [6, 7, 8]. Tổng 15 so sánh, 8 đổi chỗ — ít so sánh nhất trên dãy mẫu.",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình Z — Đã sắp xếp",
        "type": "bars"
       }
      ],
      "input": "[5, 2, 8, 1, 7, 3, 6, 4]",
      "output": "[1, 2, 3, 4, 5, 6, 7, 8]\nSo sánh: 15 | Đổi chỗ: 8",
      "problem": "Sắp xếp tăng dần dãy [5, 2, 8, 1, 7, 3, 6, 4] bằng thuật toán chia trục nhanh (kiểu Lomuto): lấy phần tử cuối làm trục, dồn mọi phần tử nhỏ hơn trục về phía trái, đặt trục vào giữa, rồi đệ quy hai phía.",
      "proof": "Sau phân hoạch, mọi phần tử trái trục đều nhỏ hơn trục và mọi phần tử phải đều lớn hơn trục, nên vị trí của trục chính là vị trí của nó trong dãy đã sắp xếp — không bao giờ phải di chuyển nữa. Hai phía độc lập nhau và ngắn hơn đoạn ban đầu, nên theo quy nạp đệ quy sắp xếp đúng từng phía, ghép lại được toàn dãy tăng dần.",
      "pseudo": "1. Nếu đoạn còn ≤ 1 phần tử: dừng.\n2. Lấy phần tử cuối làm trục; đặt i = đầu đoạn.\n3. Quét j từ đầu đến trước trục: nếu a[j] < trục thì đổi chỗ a[i], a[j] (khi i khác j) và tăng i.\n4. Đổi trục vào vị trí i.\n5. Đệ quy đoạn trái trục và đoạn phải trục.",
      "python": "a = [5, 2, 8, 1, 7, 3, 6, 4]\nso_sanh = 0\ndoi_cho = 0\n\ndef chia_nhanh(lo, hi):\n    global so_sanh, doi_cho\n    if lo >= hi:\n        return\n    truc = a[hi]\n    i = lo\n    for j in range(lo, hi):\n        so_sanh += 1\n        if a[j] < truc:\n            if i != j:\n                a[i], a[j] = a[j], a[i]\n                doi_cho += 1\n            i += 1\n    if i != hi:\n        a[i], a[hi] = a[hi], a[i]\n        doi_cho += 1\n    chia_nhanh(lo, i - 1)\n    chia_nhanh(i + 1, hi)\n\nchia_nhanh(0, len(a) - 1)\nprint(a)\nprint(\"So sánh:\", so_sanh, \"| Đổi chỗ:\", doi_cho)",
      "scratch": "Scratch không có đệ quy trả giá trị tiện lợi, nên dựng bản chia trục bằng ngăn xếp đoạn: khi bấm cờ xanh, tạo danh sách «day» chứa 5, 2, 8, 1, 7, 3, 6, 4 và hai danh sách «dau_doan», «cuoi_doan» chứa 1 và 8. Lặp lại cho tới khi ngăn xếp rỗng: lấy một đoạn ra; nếu đoạn dài hơn 1 thì lấy mục cuối làm trục, quét bằng biến j và biến i dồn các mục nhỏ hơn trục về trái (hoán đổi bằng biến tạm), đặt trục vào vị trí i, rồi đẩy hai đoạn con trái và phải vào ngăn xếp.",
      "table": {
       "head": [
        "Phân hoạch đoạn",
        "Trục",
        "So sánh",
        "Đổi chỗ",
        "Dãy sau phân hoạch"
       ],
       "rows": [
        [
         "[5, 2, 8, 1, 7, 3, 6, 4]",
         "4",
         "7",
         "4",
         "[2, 1, 3, 4, 7, 8, 6, 5]"
        ],
        [
         "[2, 1, 3]",
         "3",
         "2",
         "0",
         "[2, 1, 3, 4, 7, 8, 6, 5]"
        ],
        [
         "[2, 1]",
         "1",
         "1",
         "1",
         "[1, 2, 3, 4, 7, 8, 6, 5]"
        ],
        [
         "[7, 8, 6, 5]",
         "5",
         "3",
         "1",
         "[1, 2, 3, 4, 5, 8, 6, 7]"
        ],
        [
         "[8, 6, 7]",
         "7",
         "2",
         "2",
         "[1, 2, 3, 4, 5, 6, 7, 8]"
        ],
        [
         "Tổng",
         "—",
         "15",
         "8",
         "—"
        ]
       ]
      },
      "variant": "Chọn trục khéo hơn để tránh trường hợp xấu: lấy trung vị của ba số đầu–giữa–cuối, hoặc chọn trục ngẫu nhiên. Với dãy đã sắp xếp sẵn, trung vị của ba số chính là phần tử giữa nên chia rất đều, trong khi lấy số cuối làm trục sẽ suy biến thành O(n²). Đổi lại, chia trục nhanh không ổn định: các phần tử bằng nhau có thể bị đảo thứ tự ban đầu."
     },
     "scenario": "Chọn bạn cầm thẻ 4 làm «mốc»: mọi bạn cầm số nhỏ hơn 4 đứng sang trái, mọi bạn cầm số lớn hơn 4 đứng sang phải. Ngày sau một lần chia như vậy, bạn cầm thẻ 4 đã đứng đúng vị trí thứ tư trong hàng cuối cùng chưa? Vì sao chắc chắn?",
     "slug": "chia-truc-nhanh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Phân hoạch bằng hai con trỏ và đệ quy hai phía là bài code Python thử thách; đếm so sánh theo từng lần phân hoạch."
      },
      {
       "bang": "M1",
       "why": "Lập luận trục về đúng vị trí và phân tích trường hợp xấu nhất khi trục lệch là toán-logic/chứng minh."
      }
     ],
     "title": "Chia trục nhanh — một phần tử về đúng chỗ ngay"
    },
    {
     "code": "2.6",
     "exercises": [
      {
       "hint": "Ít so sánh nhất: chia trục nhanh (15). Ít đổi chỗ nhất: chọn (6).",
       "level": "Dễ",
       "task": "Đọc bảng kết quả: trên dãy mẫu, thuật toán nào ít so sánh nhất trong năm thuật toán? Ít đổi chỗ/dịch nhất?"
      },
      {
       "hint": "Nổi bọt 64×63/2 = 2.016; trộn 64×6 = 384; tỉ lệ 5,25 lần.",
       "level": "Trung bình",
       "task": "Tính số so sánh của nổi bọt và số lần ghi của trộn với n = 64 bằng công thức, rồi tính tỉ lệ chênh lệch."
      },
      {
       "hint": "523.776 so với 10.240 cho thấy dữ liệu lớn không thể dùng O(n²); nhưng dãy vài phần tử, gần có thứ tự, hoặc khi dạy khái niệm đầu tiên thì nổi bọt đơn giản và đủ nhanh.",
       "level": "Nâng cao",
       "task": "Một bạn nói: «Cứ dùng nổi bọt cho mọi dữ liệu vì dễ viết». Dùng số liệu n = 1.024 để phản biện, nhưng cũng nêu trường hợp nổi bọt vẫn hợp lí."
      },
      {
       "hint": "Cùng dữ liệu cho mọi thuật toán, đếm so sánh bằng bộ đếm trong code thay vì bấm giờ, lặp nhiều dãy ngẫu nhiên lấy trung bình, vẽ bảng/đồ thị theo n để thấy xu hướng tăng trưởng.",
       "level": "Chuyên sâu",
       "task": "Thiết kế thí nghiệm đua công bằng cho ba thuật toán trên dãy ngẫu nhiên dài 100, 1.000, 10.000: nêu rõ cách đếm, số lần lặp và cách trình bày kết quả để kết luận đáng tin."
      }
     ],
     "goal": "So sánh công bằng hai thuật toán trên cùng dữ liệu bằng cách đếm so sánh thật, và hiểu vì sao thuật toán chia để trị thắng rõ khi dữ liệu lớn dần dù nổi bọt đơn giản hơn.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.1",
      "2.4",
      "2.5"
     ],
     "misconception": {
      "right": "Chênh lệch tăng theo kích thước: n = 8 tỉ lệ khoảng 1,6 lần; n = 1.024 nổi bọt cần khoảng 523.776 so sánh còn trộn khoảng 10.240 lần ghi — hơn 50 lần. Thuật toán O(n²) và O(n log n) chỉ trông giống nhau khi dữ liệu còn bé.",
      "wrong": "Với 8 phần tử trộn chỉ thắng 17 so với 28, chênh lệch nhỏ nên hai thuật toán «gần như nhau»."
     },
     "model": "raceSort",
     "predict": {
      "answer": 1,
      "explain": "Đếm thật: nổi bọt so sánh 7+6+5+4+3+2+1 = 28 lần; trộn so sánh 1+1+3+1+1+3+7 = 17 lần. Cùng một dãy nhưng cách tổ chức công việc khác nhau cho số so sánh khác nhau.",
      "options": [
       "Nổi bọt, vì nó đơn giản và đổi chỗ ngay khi thấy sai",
       "Trộn, với 17 so sánh so với 28 của nổi bọt",
       "Bằng nhau, vì cả hai cùng sắp xếp một dãy"
      ],
      "q": "Trên cùng dãy [5, 2, 8, 1, 7, 3, 6, 4], thuật toán nào tốn ít lần so sánh hơn?"
     },
     "sample": {
      "formula": "Nổi bọt: n(n−1)/2 so sánh — n = 8 cho 28, n = 64 cho 2.016, n = 1.024 cho 523.776. Trộn: khoảng n·log₂n lần ghi — n = 8 cho 24, n = 64 cho 384, n = 1.024 cho 10.240. Vì log₂n tăng rất chậm so với n, cách biệt phình ra theo kích thước dữ liệu: đây là khác biệt giữa O(n²) và O(n log n).",
      "frames": [
       {
        "caption": "Hai đội nhận dãy giống hệt nhau. Trọng tài chỉ đếm số lần so sánh hai số.",
        "hi": [
         0,
         7
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Cùng vạch xuất phát",
        "type": "bars"
       },
       {
        "caption": "Nổi bọt tốn 7 so sánh cho lượt 1 mới chốt được số 8. Trộn chỉ cần 4 so sánh để có bốn cặp có thứ tự [2,5], [1,8], [3,7], [4,6].",
        "hi": [
         7
        ],
        "items": [
         2,
         5,
         1,
         7,
         3,
         6,
         4,
         8
        ],
        "label": "Hình B — Nổi bọt hết lượt 1, trộn xong các cặp",
        "type": "bars"
       },
       {
        "caption": "Trộn hoàn tất ở so sánh thứ 17. Sau đúng 17 so sánh, nổi bọt vẫn đang ở lượt 3 và dãy mới tới [1, 2, 3, 5, 6, 4, 7, 8] — chưa có thứ tự, còn phải so sánh tiếp tới 28 mới xong theo thuật toán gốc.",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình C — Trộn về đích trước",
        "type": "bars"
       },
       {
        "caption": "Trộn thắng về so sánh nhưng tốn thêm bộ nhớ phụ để ghi kết quả trộn; nổi bọt sửa ngay trên dãy và dễ cài đặt hơn.",
        "head": [
         "Thuật toán",
         "So sánh",
         "Ghi/đổi chỗ"
        ],
        "hi": [
         1
        ],
        "items": [
         "Nổi bọt: 28 so sánh, 14 đổi chỗ",
         "Trộn: 17 so sánh, 24 lần ghi",
         "Trộn thắng trên dãy mẫu"
        ],
        "label": "Hình Z — Bảng kết quả cuộc đua",
        "rows": [
         [
          "Nổi bọt",
          28,
          14
         ],
         [
          "Trộn",
          17,
          24
         ],
         [
          "Kết quả",
          "Trộn thắng",
          "trên dãy mẫu"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "[5, 2, 8, 1, 7, 3, 6, 4] cho cả hai thuật toán",
      "output": "Nổi bọt: ([1, 2, 3, 4, 5, 6, 7, 8], 28)\nTrộn:    ([1, 2, 3, 4, 5, 6, 7, 8], 17)",
      "problem": "Cho cùng dãy [5, 2, 8, 1, 7, 3, 6, 4], chạy nổi bọt và trộn, đếm số lần so sánh của mỗi thuật toán và kết luận thuật toán nào thắng; sau đó dự đoán cách biệt khi n tăng lên 64 và 1.024.",
      "proof": "Tính công bằng của cuộc đua: cùng dãy đầu vào, cùng tiêu chí đếm (mỗi lần so sánh hai phần tử tính một), cả hai đều cho dãy đã sắp xếp đúng. Số đếm 28 và 17 được kiểm chứng bằng chương trình đếm chạy thật, khớp với công thức 7+6+...+1 của nổi bọt và tổng từng bước trộn 1+1+3+1+1+3+7. Dự đoán cho n lớn suy từ công thức độ phức tạp đã chứng minh ở nút 2.1 và 2.4.",
      "pseudo": "1. Chạy nổi bọt trên bản sao của dãy, đếm so sánh (nút 2.1).\n2. Chạy trộn trên bản sao khác của cùng dãy, đếm so sánh (nút 2.4).\n3. So hai bộ đếm; lặp lại với dãy dài hơn để thấy cách biệt tăng.",
      "python": "def noi_bot(a):\n    a = a[:]\n    so_sanh = 0\n    for i in range(len(a) - 1):\n        for j in range(len(a) - 1 - i):\n            so_sanh += 1\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n    return a, so_sanh\n\ndef tron(a):\n    if len(a) <= 1:\n        return a, 0\n    giua = len(a) // 2\n    trai, c1 = tron(a[:giua])\n    phai, c2 = tron(a[giua:])\n    ket_qua = []\n    i = j = so_sanh = 0\n    while i < len(trai) and j < len(phai):\n        so_sanh += 1\n        if trai[i] <= phai[j]:\n            ket_qua.append(trai[i])\n            i += 1\n        else:\n            ket_qua.append(phai[j])\n            j += 1\n    return ket_qua + trai[i:] + phai[j:], c1 + c2 + so_sanh\n\nday = [5, 2, 8, 1, 7, 3, 6, 4]\nprint(\"Nổi bọt:\", noi_bot(day))\nprint(\"Trộn:   \", tron(day))",
      "scratch": "Dựng hai hàng cột song song: hàng trên chạy nổi bọt (hai vòng lặp, hoán đổi mục kề nhau trong danh sách «day_bong»), hàng dưới chạy trộn theo tầng (độ dài đoạn nhân đôi 1 → 2 → 4, trộn vào danh sách «tam»). Hai biến «dem_bong» và «dem_tron» tăng mỗi lần so sánh và hiện trên sân khấu; đội nào xếp xong trước thì phát tín hiệu «về đích» và dừng đồng hồ bấm giờ.",
      "table": {
       "head": [
        "Thuật toán",
        "So sánh (n = 8, đếm thật)",
        "Đổi chỗ / ghi",
        "n = 64 (công thức)",
        "n = 1.024 (công thức)"
       ],
       "rows": [
        [
         "Nổi bọt (2.1)",
         "28",
         "14 đổi chỗ",
         "2.016 so sánh",
         "523.776 so sánh"
        ],
        [
         "Trộn (2.4)",
         "17",
         "24 lần ghi",
         "384 lần ghi",
         "10.240 lần ghi"
        ],
        [
         "Chọn (2.2) — tham khảo",
         "28",
         "6 đổi chỗ",
         "2.016 so sánh",
         "523.776 so sánh"
        ],
        [
         "Chèn (2.3) — tham khảo",
         "19",
         "14 lần dịch",
         "Phụ thuộc dữ liệu",
         "Phụ thuộc dữ liệu"
        ],
        [
         "Chia trục nhanh (2.5) — tham khảo",
         "15",
         "8 đổi chỗ",
         "Trung bình ~n·log₂n",
         "Trung bình ~n·log₂n"
        ]
       ]
      },
      "variant": "Đua công bằng còn phải xét các tiêu chí khác: bộ nhớ phụ (trộn cần thêm cỡ n, nổi bọt gần như không), tính ổn định (cả hai đều ổn định nếu trộn lấy nửa trái khi bằng nhau), và độ đơn giản khi cài đặt. Với dãy rất ngắn hoặc gần như đã có thứ tự, chèn (2.3) hoặc nổi bọt có cờ dừng sớm có thể thắng cả trộn — vì vậy thư viện sắp xếp thật thường kết hợp nhiều thuật toán theo kích thước đoạn."
     },
     "scenario": "Hai đội cùng xếp 8 thẻ số 5, 2, 8, 1, 7, 3, 6, 4. Đội Nổi Bọt chỉ đổi chỗ hai thẻ kề nhau; đội Trộn chia thẻ làm đôi, xếp từng nửa rồi trộn. Trọng tài đếm mỗi lần so sánh hai thẻ. Đội nào thắng, và nếu tăng lên 1.024 thẻ thì cách biệt ra sao?",
     "slug": "dua-sap-xep",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Viết chương trình đếm so sánh cho cả hai thuật toán và chạy đua trên nhiều kích thước dữ liệu là bài code Python tổng hợp."
      },
      {
       "bang": "M1",
       "why": "So sánh n(n−1)/2 với n·log₂n ở các mốc n = 8, 64, 1.024 là toán-logic về tốc độ tăng trưởng."
      },
      {
       "bang": "D1",
       "why": "Dựng hoạt cảnh đua hai hàng cột sắp xếp song song trong Scratch, có bộ đếm so sánh chạy trực tiếp — sáng tạo trình diễn thuật toán."
      }
     ],
     "title": "Đua sắp xếp — nổi bọt đấu trộn trên cùng một dãy"
    },
    {
     "code": "2.7",
     "exercises": [
      {
       "hint": "Ô 6 có 3 bạn, ô 8 có 3 bạn, ô 9 có 1 bạn, ô 10 có 1 bạn. Dãy đã xếp: 6, 6, 6, 8, 8, 8, 9, 10.",
       "level": "Dễ",
       "task": "Lập bảng đếm 11 ô bằng tay cho điểm của 8 bạn: 8, 6, 8, 10, 6, 8, 9, 6. Sau đó trải ra dãy đã sắp xếp."
      },
      {
       "hint": "Bảng đếm chỉ cần 6 ô cho các giá trị 0 đến 5. Kết quả đúng: bảng đếm [1, 0, 0, 4, 2, 3], dãy đã xếp [0, 3, 3, 3, 3, 4, 4, 5, 5, 5].",
       "level": "Trung bình",
       "task": "Viết chương trình Python sắp xếp đếm phân phối cho số sao mỗi bạn nhận trong tuần, biết số sao là số nguyên từ 0 đến 5: [3, 5, 3, 0, 4, 5, 3, 4, 5, 3]. In bảng đếm 6 ô và dãy đã xếp."
      },
      {
       "hint": "Cộng dồn: tới điểm 6 được 1 bạn, tới điểm 7 được 5 bạn, tới điểm 8 được 7 bạn. Vị trí 6 và 7 đều là điểm 8, trung vị bằng 8.",
       "level": "Nâng cao",
       "task": "Từ bảng đếm của bài mẫu, không trải toàn bộ dãy, hãy tìm điểm trung vị của 12 bạn (trung bình của điểm ở vị trí 6 và 7 trong dãy đã xếp) bằng cách cộng dồn các ô đếm."
      },
      {
       "hint": "Điểm 0 đến 10: đếm tốn khoảng 1 000 + 11 thao tác và 11 ô nhớ, nổi bọt cần khoảng 499 500 lần so sánh. Khoảng 0 đến 1 000 000: bảng đếm cần 1 000 001 ô, phần lớn trống, nên cách đếm thua về bộ nhớ và thời gian quét ô.",
       "level": "Chuyên sâu",
       "task": "So sánh sắp xếp đếm phân phối với nổi bọt khi xếp điểm 0 đến 10 của 1 000 bạn, và khi xếp 1 000 số nguyên bất kì từ 0 đến 1 000 000. Trường hợp nào cách đếm thắng, trường hợp nào thua, vì sao?"
      }
     ],
     "goal": "Sắp xếp các giá trị thuộc một khoảng nhỏ, biết trước (điểm nguyên 0 đến 10) bằng cách đếm số lần mỗi giá trị xuất hiện rồi trải ra theo thứ tự, không cần so sánh cặp nào.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.1",
      "2.6",
      "1.7",
      "2.2"
     ],
     "misconception": {
      "right": "Nó chỉ hợp khi giá trị thuộc khoảng nhỏ biết trước, như điểm nguyên 0 đến 10 với 11 ô đếm. Nếu giá trị trải từ 0 đến 1 000 000 thì cần hơn một triệu ô đếm, phần lớn bỏ trống. Điểm thập phân như 7,5 cũng không có ô riêng nếu chưa đổi thang đo.",
      "wrong": "Sắp xếp đếm phân phối là cách sắp xếp nhanh nhất cho mọi dãy số, vì nó không phải so sánh cặp nào."
     },
     "model": "countingSort",
     "predict": {
      "answer": 0,
      "explain": "Trải theo giá trị tăng dần: trước điểm 7 chỉ có một điểm 6, nên điểm 6 chiếm vị trí 1 và bốn điểm 7 chiếm tiếp vị trí 2 đến 5. Số bạn đông hay ít không đổi thứ tự giá trị.",
      "options": [
       "Vị trí 2, 3, 4, 5 (ngay sau điểm 6 duy nhất)",
       "Vị trí 1, 2, 3, 4 (điểm 7 đông nhất nên đứng đầu)",
       "Vị trí 7, 8, 9, 10 (điểm mấy thì đứng ở vị trí đó)"
      ],
      "q": "Bảng đếm cho biết điểm 6 có 1 bạn, điểm 7 có 4 bạn. Khi trải dãy đã sắp xếp từ nhỏ đến lớn, bốn điểm 7 nằm ở vị trí nào?"
     },
     "sample": {
      "formula": "Đếm n = 12 điểm vào k = 11 ô, rồi quét 11 ô và ghi ra 12 điểm: khoảng n + k thao tác đơn giản và 0 lần so sánh cặp điểm. Nổi bọt trên cùng 12 điểm cần 12 × 11 / 2 = 66 lần so sánh. Đổi lại, cách đếm tốn thêm 11 ô nhớ cho bảng đếm.",
      "frames": [
       {
        "caption": "12 điểm chưa có thứ tự. Điểm đầu tiên là 7, nó sẽ tăng ô số 7 trong bảng đếm.",
        "hi": [
         0
        ],
        "items": [
         7,
         9,
         7,
         10,
         8,
         7,
         9,
         6,
         8,
         7,
         10,
         9
        ],
        "label": "Hình A — Điểm gốc chưa xếp",
        "type": "array"
       },
       {
        "caption": "Đếm xong một lượt: điểm 6 có 1 bạn, 7 có 4 bạn, 8 có 2 bạn, 9 có 3 bạn, 10 có 2 bạn. Các ô 0 đến 5 đều bằng 0.",
        "hi": [
         6,
         7,
         8,
         9,
         10
        ],
        "items": [
         0,
         0,
         0,
         0,
         0,
         0,
         1,
         4,
         2,
         3,
         2
        ],
        "label": "Hình B — Bảng đếm 11 ô (điểm 0 đến 10)",
        "labels": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8,
         9,
         10
        ],
        "type": "bars"
       },
       {
        "caption": "Trải theo ô tăng dần: một điểm 6, rồi bốn điểm 7. Chưa cần so sánh cặp điểm nào.",
        "hi": [
         1,
         2,
         3,
         4
        ],
        "items": [
         6,
         7,
         7,
         7,
         7
        ],
        "label": "Hình C — Trải ra từ điểm nhỏ nhất",
        "type": "array"
       },
       {
        "caption": "Trải hết 11 ô được 12 điểm tăng dần, từ 6 đến 10. Tổng số điểm trải ra bằng tổng bảng đếm: 1 + 4 + 2 + 3 + 2 = 12.",
        "hi": [
         0,
         11
        ],
        "items": [
         6,
         7,
         7,
         7,
         7,
         8,
         8,
         9,
         9,
         9,
         10,
         10
        ],
        "label": "Hình Z — Dãy điểm đã sắp xếp",
        "type": "array"
       }
      ],
      "input": "điểm = [7, 9, 7, 10, 8, 7, 9, 6, 8, 7, 10, 9], điểm nguyên từ 0 đến 10",
      "output": "[0, 0, 0, 0, 0, 0, 1, 4, 2, 3, 2]\n[6, 7, 7, 7, 7, 8, 8, 9, 9, 9, 10, 10]",
      "problem": "Điểm của 12 bạn lần lượt là 7, 9, 7, 10, 8, 7, 9, 6, 8, 7, 10, 9. Dùng bảng đếm 11 ô cho các điểm 0 đến 10 để sắp xếp điểm tăng dần, in bảng đếm và dãy đã sắp xếp.",
      "proof": "Mỗi bạn đóng góp đúng 1 vào ô của điểm của mình, nên ô d chứa đúng số bạn đạt điểm d. Trải các ô theo thứ tự d = 0, 1, ..., 10 và ghi mỗi điểm d đúng số lần trong ô, dãy thu được tăng dần vì mọi điểm ghi sau đều lớn hơn hoặc bằng điểm ghi trước. Tổng số điểm ghi ra là 0 + 0 + 0 + 0 + 0 + 0 + 1 + 4 + 2 + 3 + 2 = 12, không thừa không thiếu bạn nào.",
      "pseudo": "dem ← danh sách 11 số 0 (ô cho điểm 0 đến 10)\nLẶP QUA từng điểm d trong điểm:\n    tăng dem[d] lên 1\nket_qua ← danh sách rỗng\nLẶP d từ 0 đến 10:\n    LẶP dem[d] lần:\n        thêm d vào ket_qua\nIN dem và ket_qua",
      "python": "điểm = [7, 9, 7, 10, 8, 7, 9, 6, 8, 7, 10, 9]\ndem = [0] * 11\nfor d in điểm:\n    dem[d] = dem[d] + 1\nket_qua = []\nfor d in range(11):\n    ket_qua = ket_qua + [d] * dem[d]\nprint(dem)\nprint(ket_qua)",
      "scratch": "khi bấm cờ xanh\nxóa tất cả khỏi [đếm v]\nlặp lại (11) lần\n  thêm (0) vào [đếm v]\nđặt [i v] thành (1)\nlặp lại (độ dài của [điểm v]) lần\n  đặt [ô v] thành ((mục (i) của [điểm v]) + (1))\n  thay thế mục (ô) của [đếm v] bằng ((mục (ô) của [đếm v]) + (1))\n  thay đổi [i v] một lượng (1)\nxóa tất cả khỏi [đã xếp v]\nđặt [d v] thành (0)\nlặp lại (11) lần\n  lặp lại (mục ((d) + (1)) của [đếm v]) lần\n    thêm (d) vào [đã xếp v]\n  thay đổi [d v] một lượng (1)",
      "table": {
       "head": [
        "Điểm",
        "Số bạn (ô đếm)",
        "Vị trí trong dãy đã xếp"
       ],
       "rows": [
        [
         "0 đến 5",
         "0",
         "Không xuất hiện"
        ],
        [
         "6",
         "1",
         "Vị trí 1"
        ],
        [
         "7",
         "4",
         "Vị trí 2 đến 5"
        ],
        [
         "8",
         "2",
         "Vị trí 6 đến 7"
        ],
        [
         "9",
         "3",
         "Vị trí 8 đến 10"
        ],
        [
         "10",
         "2",
         "Vị trí 11 đến 12"
        ]
       ]
      },
      "variant": "Điểm có một chữ số thập phân như 7,5 vẫn xếp được bằng cách đếm nếu nhân mọi điểm với 10: thang 0 đến 100 cần 101 ô. Nhưng chiều cao của học sinh đo bằng mi-li-mét, trải từ 1 100 đến 1 600, cần 501 ô cho một lớp 35 bạn, phần lớn ô trống; khi khoảng giá trị quá rộng so với số phần tử, sắp xếp so sánh như trộn (2.4) hợp lí hơn."
     },
     "scenario": "Cô giáo có điểm kiểm tra của 12 bạn: 7, 9, 7, 10, 8, 7, 9, 6, 8, 7, 10, 9. Điểm chỉ có thể là số nguyên từ 0 đến 10, tức 11 giá trị khả thi. Thay vì so sánh từng cặp điểm như nổi bọt, em đếm xem mỗi điểm có mấy bạn, rồi viết lại các điểm từ nhỏ đến lớn, mỗi điểm lặp lại đúng số bạn đã đếm.",
     "slug": "sap-xep-dem-phan-phoi",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Danh sách đếm 11 ô, vòng lặp tăng ô theo giá trị và vòng lặp trải kết quả là bài Python gọn, rèn chỉ số danh sách và tư duy đánh đổi bộ nhớ lấy tốc độ."
      },
      {
       "bang": "M1",
       "why": "Bảng phân phối điểm, tổng số bạn 1 + 4 + 2 + 3 + 2 = 12 và vị trí của từng nhóm điểm là toán thống kê, đếm và lập luận thứ tự."
      },
      {
       "bang": "D1",
       "why": "Xếp hạng điểm trò chơi từ 0 đến 10 trong Scratch bằng danh sách đếm 11 ô: mỗi lượt chơi tăng một ô, bảng xếp hạng trải ra ngay không cần đổi chỗ."
      }
     ],
     "title": "Sắp xếp đếm phân phối — điểm 0 đến 10"
    },
    {
     "code": "2.8",
     "exercises": [
      {
       "hint": "Xét nút 9 (con 7) giữ nguyên; nút 3 so với con 9 và 2, đổi với 9 rồi chìm tiếp so với 7: đống [9, 7, 2, 3].",
       "level": "Dễ",
       "task": "Vun dãy [3, 9, 2, 7] thành đống lớn nhất bằng tay, ghi dãy sau khi vun."
      },
      {
       "hint": "Kết quả [1, 2, 5, 6, 9, 11]. Dùng lại hàm cho chìm xuống của bài mẫu.",
       "level": "Trung bình",
       "task": "Viết chương trình Python sắp xếp vun đống cho [6, 2, 11, 5, 9, 1] và in dãy đã xếp."
      },
      {
       "hint": "Mỗi tầng chứa gấp đôi số nút tầng trên, nên n nút cần khoảng log2(n) tầng. Phần tử chìm xuống đi qua tối đa một đường từ đỉnh tới lá, tức O(log n) bước.",
       "level": "Nâng cao",
       "task": "Vì sao chiều cao cây đống n phần tử là khoảng log2(n), và điều đó quyết định chi phí mỗi lần lấy đỉnh thế nào?"
      },
      {
       "hint": "Vun đống dùng O(1) bộ nhớ phụ nhưng không ổn định; trộn cần O(n) bộ nhớ phụ nhưng ổn định. Bộ nhớ chật chọn vun đống, cần giữ thứ tự phần tử bằng nhau chọn trộn.",
       "level": "Chuyên sâu",
       "task": "So sánh vun đống với trộn hai nửa (2.4) về bộ nhớ phụ và tính ổn định, nêu trường hợp chọn mỗi cách."
      }
     ],
     "goal": "Sắp xếp bằng cấu trúc đống (heap): vun dãy thành cây mà cha luôn lớn hơn con, rồi lần lượt lấy đỉnh lớn nhất đặt về cuối dãy.",
     "grades": [
      5
     ],
     "links": [
      "2.6",
      "7.9",
      "2.2",
      "7.4"
     ],
     "misconception": {
      "right": "Đống chỉ bảo đảm cha lớn hơn con, các nhánh khác nhau không so với nhau: [10, 5, 8, ...] có 5 đứng trước 8. Muốn dãy tăng dần phải lấy đỉnh ra từng lần một.",
      "wrong": "Đống là cây đã sắp xếp hoàn toàn, đọc theo thứ tự trái sang phải là dãy tăng dần."
     },
     "model": "heapSort",
     "predict": {
      "answer": 0,
      "explain": "Cha lớn hơn con ở mọi nút nên đỉnh lớn hơn mọi phần tử trong cây con của nó, tức toàn bộ dãy. Đó là lí do lấy đỉnh ra là lấy đúng phần tử lớn nhất.",
      "options": [
       "Là phần tử lớn nhất của cả dãy",
       "Chỉ lớn hơn hai con trực tiếp, chưa chắc lớn nhất",
       "Là phần tử ở giữa dãy"
      ],
      "q": "Trong đống [10, 5, 8, 4, 1, 3, 7], phần tử ở đỉnh 10 có tính chất gì?"
     },
     "sample": {
      "formula": "Vun đống tốn O(n), mỗi lần lấy đỉnh và cho phần tử mới chìm xuống tốn O(log n) vì chiều cao cây là log n. Tổng O(n log n) trong mọi trường hợp, bộ nhớ phụ O(1). Bài mẫu: 19 lần so sánh, 14 lần đổi chỗ.",
      "frames": [
       {
        "caption": "Bảy số 4, 10, 3, 5, 1, 8, 7 chưa có cấu trúc đống.",
        "hi": [
         1
        ],
        "items": [
         4,
         10,
         3,
         5,
         1,
         8,
         7
        ],
        "label": "Hình A — Dãy ban đầu chưa vun",
        "type": "bars"
       },
       {
        "caption": "Đống [10, 5, 8, 4, 1, 3, 7]: mọi cha đều lớn hơn con, đỉnh 10 là lớn nhất.",
        "edges": [
         [
          "10",
          "5"
         ],
         [
          "10",
          "8"
         ],
         [
          "5",
          "4"
         ],
         [
          "5",
          "1"
         ],
         [
          "8",
          "3"
         ],
         [
          "8",
          "7"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình B — Đã vun thành đống lớn nhất",
        "nodes": [
         {
          "id": "10",
          "label": "10",
          "x": 310,
          "y": 55
         },
         {
          "id": "5",
          "label": "5",
          "x": 170,
          "y": 150
         },
         {
          "id": "8",
          "label": "8",
          "x": 450,
          "y": 150
         },
         {
          "id": "4",
          "label": "4",
          "x": 90,
          "y": 250
         },
         {
          "id": "1",
          "label": "1",
          "x": 250,
          "y": 250
         },
         {
          "id": "3",
          "label": "3",
          "x": 370,
          "y": 250
         },
         {
          "id": "7",
          "label": "7",
          "x": 530,
          "y": 250
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Đổi 10 với 7 ở cuối rồi cho 7 chìm xuống: đống còn lại [8, 5, 7, 4, 1, 3], cuối dãy đã chốt 10.",
        "done": [
         6
        ],
        "hi": [
         0
        ],
        "items": [
         8,
         5,
         7,
         4,
         1,
         3,
         10
        ],
        "label": "Hình C — Lấy 10 về cuối, vun lại phần còn lại",
        "type": "bars"
       },
       {
        "caption": "Lặp lại lấy đỉnh: 8, 7, 5, 4, 3, 1 lần lượt về đúng chỗ. Kết quả [1, 3, 4, 5, 7, 8, 10].",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5,
         6
        ],
        "items": [
         1,
         3,
         4,
         5,
         7,
         8,
         10
        ],
        "label": "Hình Z — Dãy tăng dần",
        "type": "bars"
       }
      ],
      "input": "a = [4, 10, 3, 5, 1, 8, 7]",
      "output": "[1, 3, 4, 5, 7, 8, 10]\nSo sánh: 19, đổi chỗ: 14",
      "problem": "Sắp xếp tăng dần dãy [4, 10, 3, 5, 1, 8, 7] bằng sắp xếp vun đống, đếm số lần so sánh và đổi chỗ.",
      "proof": "Tính chất đống bảo đảm đỉnh là lớn nhất của phần chưa xếp, nên đặt đỉnh về cuối phần chưa xếp là đúng chỗ cuối cùng của nó. Sau khi lấy ra, chỉ phần tử đưa lên đỉnh có thể vi phạm tính chất đống, cho nó chìm xuống khôi phục đống. Lặp lại, phần cuối dãy luôn là các số lớn nhất đã chốt theo thứ tự tăng dần.",
      "pseudo": "VUN dãy thành đống lớn nhất (cha ≥ con)\nLẶP end từ cuối về đầu:\n    đổi đỉnh với a[end]  (đỉnh về đúng chỗ)\n    cho phần tử ở đỉnh chìm xuống trong phần chưa chốt",
      "python": "a = [4, 10, 3, 5, 1, 8, 7]\nso_sanh = 0\ndoi_cho = 0\ndef chim(n, i):\n    global so_sanh, doi_cho\n    while True:\n        trai, phai, lon = 2 * i + 1, 2 * i + 2, i\n        if trai < n:\n            so_sanh = so_sanh + 1\n            if a[trai] > a[lon]:\n                lon = trai\n        if phai < n:\n            so_sanh = so_sanh + 1\n            if a[phai] > a[lon]:\n                lon = phai\n        if lon == i:\n            break\n        a[i], a[lon] = a[lon], a[i]\n        doi_cho = doi_cho + 1\n        i = lon\nfor i in range(len(a) // 2 - 1, -1, -1):\n    chim(len(a), i)\nfor end in range(len(a) - 1, 0, -1):\n    a[0], a[end] = a[end], a[0]\n    doi_cho = doi_cho + 1\n    chim(end, 0)\nprint(a)\nprint(\"So sánh:\", str(so_sanh) + \", đổi chỗ:\", doi_cho)",
      "scratch": "khi bấm cờ xanh\nđặt [n v] thành (độ dài của [a v])\nđặt [i v] thành (làm tròn xuống ((n) / (2)))\nlặp lại (làm tròn xuống ((n) / (2))) lần\n  gọi [cho chìm xuống từ i trong n] và đợi\n  thay đổi [i v] một lượng (-1)\nđặt [end v] thành (n)\nlặp lại ((n) - (1)) lần\n  đổi chỗ mục (1) và mục (end) của [a v]\n  thay đổi [end v] một lượng (-1)\n  gọi [cho chìm xuống từ 1 trong end] và đợi",
      "table": {
       "head": [
        "Giai đoạn",
        "Dãy sau giai đoạn",
        "So sánh tích lũy",
        "Đổi chỗ tích lũy"
       ],
       "rows": [
        [
         "Vun đống",
         "[10, 5, 8, 4, 1, 3, 7]",
         "8",
         "3"
        ],
        [
         "Lấy 10, 8 về cuối",
         "[7, 5, 3, 4, 1, 8, 10]",
         "13",
         "7"
        ],
        [
         "Lấy 7, 5 về cuối",
         "[4, 1, 3, 5, 7, 8, 10]",
         "18",
         "12"
        ],
        [
         "Lấy 4, 3, 1",
         "[1, 3, 4, 5, 7, 8, 10]",
         "19",
         "14"
        ]
       ]
      },
      "variant": "Đổi thành đống nhỏ nhất để lấy dần phần tử nhỏ nhất, hoặc chỉ lấy 3 phần tử lớn nhất đầu tiên mà không sắp xếp hết dãy — nền của hàng đợi ưu tiên 7.9."
     },
     "scenario": "Bảy chồng sách có chiều cao 4, 10, 3, 5, 1, 8, 7. Em xếp chúng thành một cây đống: chồng cao nhất ở đỉnh, mỗi cha cao hơn hai con của nó. Đỉnh 10 chắc chắn là lớn nhất nên đưa về cuối dãy đã xếp. Đưa phần tử cuối lên đỉnh, cho nó chìm xuống đúng chỗ, đỉnh mới lại là lớn nhất của phần còn lại. Lặp lại tới khi dãy tăng dần.",
     "slug": "sap-xep-vun-dong",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đống và chỉ số cha–con 2i+1, 2i+2 là bài Python nâng cao rèn tư duy cây trong mảng."
      },
      {
       "bang": "M1",
       "why": "Chiều cao cây log2(n) nối lũy thừa 2 với chi phí thuật toán."
      }
     ],
     "title": "Sắp xếp vun đống — đống lớn nhất ở đỉnh"
    },
    {
     "code": "2.9",
     "exercises": [
      {
       "hint": "Thùng theo đuôi: 21, 12 (đuôi 1, 2)... đúng thứ tự: đuôi 1: 21; đuôi 2: 12; đuôi 3: 53; đuôi 4: 34. Dãy sau lượt: [21, 12, 53, 34].",
       "level": "Dễ",
       "task": "Chạy tay lượt hàng đơn vị cho [53, 21, 34, 12] và ghi dãy sau lượt."
      },
      {
       "hint": "Đơn vị: [720, 355, 436, 457, 657, 329, 839]; chục: [720, 329, 436, 839, 355, 457, 657]; trăm: [329, 355, 436, 457, 657, 720, 839].",
       "level": "Trung bình",
       "task": "Viết chương trình Python sắp xếp cơ số cho [329, 457, 657, 839, 436, 720, 355] in dãy sau mỗi lượt."
      },
      {
       "hint": "Số 170 và 175 cùng hàng chục 7; lượt đơn vị đã đặt 170 trước 175. Nếu lượt chục đảo chúng, lượt trăm không sửa được vì cùng hàng trăm 1, kết quả sai.",
       "level": "Nâng cao",
       "task": "Vì sao mỗi lượt đếm bắt buộc phải ổn định? Cho ví dụ hai số bị xếp sai nếu lượt hàng chục đảo thứ tự trong thùng."
      },
      {
       "hint": "Số nguyên 6 chữ số: cơ số 6 lượt × 100 000 = 600 000 lần đặt thùng, thắng trộn khoảng 1,7 triệu lần so sánh. Số thực bất kì không có chữ số cố định nên cơ số không áp dụng trực tiếp, phải dùng sắp xếp so sánh.",
       "level": "Chuyên sâu",
       "task": "So sánh cơ số với trộn hai nửa khi xếp 100 000 số nguyên 6 chữ số, và khi xếp 100 000 số thực bất kì."
      }
     ],
     "goal": "Sắp xếp các số nhiều chữ số bằng cách đếm phân phối lần lượt theo hàng đơn vị, hàng chục, hàng trăm, không so sánh cặp số nào.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.7",
      "2.11",
      "1.7",
      "2.6"
     ],
     "misconception": {
      "right": "Xếp từ hàng ít quan trọng nhất và giữ ổn định mỗi lượt thì khi tới hàng trăm, các số cùng hàng trăm đã đúng thứ tự theo hàng chục và đơn vị. Xếp hàng trăm trước sẽ bị lượt sau phá vỡ.",
      "wrong": "Phải xếp theo hàng trăm trước vì hàng trăm quan trọng nhất, xếp hàng đơn vị trước là ngược đời."
     },
     "model": "radixSort",
     "predict": {
      "answer": 0,
      "explain": "Lượt này chỉ nhìn hàng đơn vị: cả hai vào thùng 0 theo đúng thứ tự xuất hiện, 170 trước 90. Tính ổn định của mỗi lượt là chìa khóa để các lượt sau không phá thứ tự đã đúng.",
      "options": [
       "Vì hàng đơn vị của cả hai đều là 0 và 170 xuất hiện trước 90 trong dãy gốc",
       "Vì 170 lớn hơn 90",
       "Vì hàng trăm của 170 nhỏ hơn"
      ],
      "q": "Sau lượt hàng đơn vị, dãy là [170, 90, 802, 2, 24, 45, 75, 66]. Vì sao 170 đứng trước 90?"
     },
     "sample": {
      "formula": "Mỗi lượt đếm n số vào 10 thùng: O(n + 10). Số lượt bằng số chữ số d của số lớn nhất: tổng O(d × (n + 10)), 0 lần so sánh cặp số. Bài mẫu: 3 lượt × 8 số = 24 lần đặt vào thùng.",
      "frames": [
       {
        "caption": "Số lớn nhất 802 có ba chữ số nên cần ba lượt đếm.",
        "hi": [
         4
        ],
        "items": [
         170,
         45,
         75,
         90,
         802,
         24,
         2,
         66
        ],
        "label": "Hình A — Tám số chưa xếp",
        "type": "array"
       },
       {
        "caption": "Xếp theo chữ số cuối: 170, 90 (đuôi 0), 802, 2 (đuôi 2), 24, 45, 75, 66.",
        "hi": [
         0,
         1
        ],
        "items": [
         170,
         90,
         802,
         2,
         24,
         45,
         75,
         66
        ],
        "label": "Hình B — Sau lượt hàng đơn vị",
        "type": "array"
       },
       {
        "caption": "Xếp theo hàng chục, giữ thứ tự lượt trước trong mỗi thùng: 802, 2, 24, 45, 66, 170, 75, 90.",
        "hi": [
         0,
         1
        ],
        "items": [
         802,
         2,
         24,
         45,
         66,
         170,
         75,
         90
        ],
        "label": "Hình C — Sau lượt hàng chục",
        "type": "array"
       },
       {
        "caption": "Hàng trăm quyết định cuối cùng: [2, 24, 45, 66, 75, 90, 170, 802].",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         2,
         24,
         45,
         66,
         75,
         90,
         170,
         802
        ],
        "label": "Hình Z — Sau lượt hàng trăm, dãy tăng dần",
        "type": "array"
       }
      ],
      "input": "a = [170, 45, 75, 90, 802, 24, 2, 66]",
      "output": "Hàng đơn vị: [170, 90, 802, 2, 24, 45, 75, 66]\nHàng chục: [802, 2, 24, 45, 66, 170, 75, 90]\nHàng trăm: [2, 24, 45, 66, 75, 90, 170, 802]",
      "problem": "Sắp xếp tăng dần [170, 45, 75, 90, 802, 24, 2, 66] bằng sắp xếp theo cơ số, ghi dãy sau mỗi lượt chữ số.",
      "proof": "Sau lượt hàng đơn vị, dãy đúng thứ tự theo hàng đơn vị. Lượt hàng chục ổn định nên các số cùng hàng chục giữ thứ tự hàng đơn vị, thành đúng thứ tự theo hai chữ số cuối. Tương tự lượt hàng trăm cho thứ tự đầy đủ. Nếu một lượt không ổn định, lập luận này gãy.",
      "pseudo": "LẶP exp = 1, 10, 100, ... tới khi vượt số lớn nhất:\n    đặt mỗi số vào thùng theo chữ số (số // exp) mod 10\n    gom các thùng 0 đến 9 thành dãy mới, giữ thứ tự trong thùng",
      "python": "a = [170, 45, 75, 90, 802, 24, 2, 66]\nfor exp, ten in [(1, \"Hàng đơn vị\"), (10, \"Hàng chục\"), (100, \"Hàng trăm\")]:\n    thung = [[] for _ in range(10)]\n    for x in a:\n        thung[(x // exp) % 10].append(x)\n    a = [x for t in thung for x in t]\n    print(ten + \":\", a)",
      "scratch": "khi bấm cờ xanh\nđặt [exp v] thành (1)\nlặp lại (3) lần\n  xóa tất cả khỏi [thùng 0 v]\n  đặt [i v] thành (1)\n  lặp lại (độ dài của [a v]) lần\n    đặt [chữ số v] thành (làm tròn xuống ((mục (i) của [a v]) / (exp)) mod (10))\n    thêm (mục (i) của [a v]) vào danh sách thùng tương ứng\n    thay đổi [i v] một lượng (1)\n  gom các thùng 0 đến 9 lại thành [a v]\n  đặt [exp v] thành ((exp) * (10))",
      "table": {
       "head": [
        "Lượt",
        "Chữ số xét",
        "Dãy sau lượt",
        "Lần đặt vào thùng"
       ],
       "rows": [
        [
         "1",
         "Đơn vị",
         "[170, 90, 802, 2, 24, 45, 75, 66]",
         "8"
        ],
        [
         "2",
         "Chục",
         "[802, 2, 24, 45, 66, 170, 75, 90]",
         "8"
        ],
        [
         "3",
         "Trăm",
         "[2, 24, 45, 66, 75, 90, 170, 802]",
         "8"
        ],
        [
         "Tổng",
         "3 lượt",
         "Đã tăng dần",
         "24"
        ]
       ]
      },
      "variant": "Đổi sang mã số 5 chữ số của học sinh toàn trường: số lượt tăng theo chữ số, không tăng theo số học sinh. So với đếm phân phối 2.7 khi giá trị chỉ 0 đến 10."
     },
     "scenario": "Tám số hiệu sách 170, 45, 75, 90, 802, 24, 2, 66 có tới ba chữ số nên sắp xếp đếm phân phối một lần cần 803 ô, quá phí. Thay vào đó em đếm theo từng chữ số: trước hết xếp theo hàng đơn vị vào 10 thùng, gom lại; rồi hàng chục; cuối cùng hàng trăm. Mỗi lượt chỉ cần 10 thùng, và thứ tự của lượt trước được giữ nguyên trong mỗi thùng nên kết quả cuối đúng.",
     "slug": "sap-xep-co-so",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Chia lấy chữ số bằng // và % cùng danh sách thùng là bài Python đặc trưng Bảng A."
      },
      {
       "bang": "M1",
       "why": "Giá trị vị trí hàng đơn vị, chục, trăm là toán số học lớp 3–4 đặt trong thuật toán."
      }
     ],
     "title": "Sắp xếp theo cơ số — đếm từng chữ số"
    },
    {
     "code": "2.10",
     "exercises": [
      {
       "hint": "Dãy con vị trí chẵn 9, 7, 8 xếp thành 7, 8, 9; dãy con lẻ 4, 2, 5 thành 2, 4, 5. Gộp lại: [7, 2, 8, 4, 9, 5].",
       "level": "Dễ",
       "task": "Chạy tay lượt gap = 2 cho dãy [9, 4, 7, 2, 8, 5] và ghi dãy sau lượt."
      },
      {
       "hint": "Khoảng cách 3: [3, 6, 8, 15, 12, 10]; gap 1: [3, 6, 8, 10, 12, 15].",
       "level": "Trung bình",
       "task": "Viết chương trình Python sắp xếp vỏ sò cho [15, 6, 10, 3, 12, 8] với gap 3, 1."
      },
      {
       "hint": "Khoảng cách 2 chỉ xếp riêng dãy con chẵn và lẻ; hai dãy con có thể lệch nhau như [8, 3, 9, 4] chưa tăng dần. Chỉ gap 1 mới so mọi cặp kề và bảo đảm thứ tự toàn dãy.",
       "level": "Nâng cao",
       "task": "Vì sao lượt gap cuối bắt buộc phải là 1? Điều gì xảy ra nếu dừng ở gap = 2?"
      },
      {
       "hint": "Chèn thường dịch 28 lần (mỗi số mới dịch qua mọi số trước). Vỏ sò gap 4, 2, 1 đưa số nhỏ nhảy xa sớm nên dịch ít hơn rõ rệt; hãy chạy chương trình đếm để có số chính xác của lịch gap em chọn.",
       "level": "Chuyên sâu",
       "task": "So sánh vỏ sò với chèn thường trên dãy ngược [8, 7, 6, 5, 4, 3, 2, 1] về số dịch chuyển, giải thích chênh lệch."
      }
     ],
     "goal": "Cải tiến sắp xếp chèn bằng cách chèn các phần tử cách nhau một khoảng gap lớn trước, thu hẹp dần gap về 1 để phần tử đi xa chỉ tốn ít bước.",
     "grades": [
      5
     ],
     "links": [
      "2.3",
      "2.6",
      "2.4"
     ],
     "misconception": {
      "right": "Vỏ sò chính là sắp xếp chèn chạy trên các dãy con cách nhau gap; gap = 1 ở lượt cuối là chèn thường. Hiểu chèn là hiểu vỏ sò, gap chỉ là lịch thu hẹp khoảng cách.",
      "wrong": "Vỏ sò là thuật toán hoàn toàn khác sắp xếp chèn, học thuộc các gap là đủ."
     },
     "model": "shellSort",
     "predict": {
      "answer": 0,
      "explain": "Chèn theo gap 4 chỉ so các phần tử cách nhau đúng 4 ô: vị trí 7 so với vị trí 3. Số 4 lớn hơn 3 nên giữ nguyên, dãy con vị trí 3–7 đã có thứ tự.",
      "options": [
       "Số 3 ở vị trí 3, cách đúng 4 ô",
       "Số 8 ngay bên trái ở vị trí 6",
       "Số 12 ở đầu dãy"
      ],
      "q": "Với gap = 4, khi xét phần tử 4 ở vị trí 7, nó được so với số nào trước?"
     },
     "sample": {
      "formula": "Chi phí phụ thuộc lịch gap; với gap giảm một nửa, thực tế khoảng O(n^1,5) trên dữ liệu thường, xấu nhất O(n²). Bài mẫu 30 lần so sánh, 19 lần dịch chuyển — nhiều hơn trộn nhưng code ngắn và không cần bộ nhớ phụ.",
      "frames": [
       {
        "caption": "Số nhỏ 3, 4 nằm xa vị trí đúng của chúng.",
        "hi": [
         3,
         7
        ],
        "items": [
         12,
         7,
         9,
         3,
         11,
         5,
         8,
         4
        ],
        "label": "Hình A — Dãy ban đầu",
        "type": "bars"
       },
       {
        "caption": "Các cặp cách 4 ô đã có thứ tự: dãy thành [11, 5, 8, 3, 12, 7, 9, 4].",
        "hi": [
         0,
         4
        ],
        "items": [
         11,
         5,
         8,
         3,
         12,
         7,
         9,
         4
        ],
        "label": "Hình B — Sau gap 4",
        "type": "bars"
       },
       {
        "caption": "Dãy con chẵn và lẻ đều đã xếp: [8, 3, 9, 4, 11, 5, 12, 7], gần đúng thứ tự.",
        "hi": [
         0,
         1
        ],
        "items": [
         8,
         3,
         9,
         4,
         11,
         5,
         12,
         7
        ],
        "label": "Hình C — Sau gap 2",
        "type": "bars"
       },
       {
        "caption": "Lượt cuối chỉ dịch ngắn: [3, 4, 5, 7, 8, 9, 11, 12].",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         3,
         4,
         5,
         7,
         8,
         9,
         11,
         12
        ],
        "label": "Hình Z — Khoảng cách 1 chèn thường, dãy tăng dần",
        "type": "bars"
       }
      ],
      "input": "a = [12, 7, 9, 3, 11, 5, 8, 4], gap = 4, 2, 1",
      "output": "Khoảng cách 4: [11, 5, 8, 3, 12, 7, 9, 4]\nKhoảng cách 2: [8, 3, 9, 4, 11, 5, 12, 7]\nKhoảng cách 1: [3, 4, 5, 7, 8, 9, 11, 12]\nSo sánh: 30, dịch chuyển: 19",
      "problem": "Sắp xếp tăng dần [12, 7, 9, 3, 11, 5, 8, 4] bằng sắp xếp vỏ sò với các gap 4, 2, 1. Ghi dãy sau mỗi gap và đếm so sánh, dịch chuyển.",
      "proof": "Lượt gap = 1 cuối cùng là sắp xếp chèn thường nên kết quả chắc chắn đúng thứ tự bất kể các gap trước. Các gap lớn chỉ giúp phần tử về gần đúng chỗ sớm, giảm dịch chuyển ở lượt cuối. Kiểm chứng dãy cuối tăng dần và đủ 8 số gốc.",
      "pseudo": "gap ← n // 2\nLẶP khi gap ≥ 1:\n    chèn từng phần tử vào dãy con cách nhau gap\n    gap ← gap // 2",
      "python": "a = [12, 7, 9, 3, 11, 5, 8, 4]\nso_sanh = 0\ndich = 0\nfor gap in [4, 2, 1]:\n    for i in range(gap, len(a)):\n        key = a[i]\n        j = i\n        while j >= gap:\n            so_sanh = so_sanh + 1\n            if a[j - gap] > key:\n                a[j] = a[j - gap]\n                dich = dich + 1\n                j = j - gap\n            else:\n                break\n        a[j] = key\n    print(\"Khoảng cách\", str(gap) + \":\", a)\nprint(\"So sánh:\", str(so_sanh) + \", dịch chuyển:\", dich)",
      "scratch": "khi bấm cờ xanh\nđặt [gap v] thành (4)\nlặp lại (3) lần\n  đặt [i v] thành ((gap) + (1))\n  lặp lại ((8) - (gap)) lần\n    đặt [key v] thành (mục (i) của [a v])\n    đặt [j v] thành (i)\n    lặp lại cho đến khi <<(j) ≤ (gap)> hoặc <(mục ((j) - (gap)) của [a v]) ≤ (key)>>\n      thay thế mục (j) của [a v] bằng (mục ((j) - (gap)) của [a v])\n      thay đổi [j v] một lượng (-(gap))\n    thay thế mục (j) của [a v] bằng (key)\n    thay đổi [i v] một lượng (1)\n  đặt [gap v] thành (làm tròn xuống ((gap) / (2)))",
      "table": {
       "head": [
        "Khoảng cách",
        "Dãy sau lượt",
        "So sánh tích lũy",
        "Dịch chuyển tích lũy"
       ],
       "rows": [
        [
         "4",
         "[11, 5, 8, 3, 12, 7, 9, 4]",
         "4",
         "3"
        ],
        [
         "2",
         "[8, 3, 9, 4, 11, 5, 12, 7]",
         "14",
         "9"
        ],
        [
         "1",
         "[3, 4, 5, 7, 8, 9, 11, 12]",
         "30",
         "19"
        ]
       ]
      },
      "variant": "Thử lịch gap khác (5, 3, 1) trên cùng dãy và so số dịch chuyển. Nhận ra lịch gap tốt là đề tài nghiên cứu thật, không có một lịch tối ưu cho mọi dữ liệu."
     },
     "scenario": "Tám thẻ số 12, 7, 9, 3, 11, 5, 8, 4. Sắp xếp chèn thường bắt số 3 ở vị trí 3 phải dịch qua từng số một. Vỏ sò (Shell) cho các số cách nhau gap = 4 so và chèn với nhau trước: số nhỏ nhảy xa về phía đầu trong một lần đổi. Sau đó gap = 2, cuối cùng gap = 1 là chèn thường nhưng dãy đã gần đúng thứ tự nên rất ít dịch chuyển.",
     "slug": "sap-xep-vo-so",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp gap lồng vòng lặp chèn là bài Python rèn chỉ số và điều kiện dừng."
      },
      {
       "bang": "M1",
       "why": "Đếm dịch chuyển theo từng gap là bài toán đếm bước so sánh hai chiến lược."
      }
     ],
     "title": "Sắp xếp vỏ sò — chèn với khoảng cách thu hẹp"
    },
    {
     "code": "2.11",
     "exercises": [
      {
       "hint": "Mai, Oanh (9 điểm, giữ thứ tự gốc), rồi Lan, Nam (7 điểm, giữ thứ tự gốc).",
       "level": "Dễ",
       "task": "Danh sách (tên, điểm): Lan 7, Mai 9, Nam 7, Oanh 9. Xếp ổn định theo điểm giảm dần, ghi thứ tự."
      },
      {
       "hint": "Sort theo giá trước, rồi sort theo loại. Python sort là ổn định (Timsort) nên thứ tự giá trong mỗi loại được giữ.",
       "level": "Trung bình",
       "task": "Viết chương trình Python xếp các sản phẩm theo loại rồi theo giá tăng dần bằng hai lượt sort ổn định."
      },
      {
       "hint": "Lượt điểm sau cùng xếp toàn cục theo điểm, phá vỡ việc gom theo lớp: Bình 4B 9 điểm nhảy lên trước Chi 4A. Khóa chính phải xếp sau cùng.",
       "level": "Nâng cao",
       "task": "Một bạn xếp theo lớp trước rồi theo điểm sau và được danh sách sai yêu cầu. Chỉ ra sai ở đâu với dữ liệu bài mẫu."
      },
      {
       "hint": "Ổn định: nổi bọt (chỉ đổi khi lớn hơn hẳn), chèn, trộn (lấy trái khi bằng), đếm phân phối. Không ổn định: chia trục nhanh và vun đống vì đổi chỗ xa nhảy qua phần tử bằng nhau.",
       "level": "Chuyên sâu",
       "task": "Trong các thuật toán đã học, nổi bọt, chèn, trộn, đếm phân phối, chia trục nhanh, vun đống: cái nào ổn định, cái nào không? Nêu lí do ngắn."
      }
     ],
     "goal": "Hiểu tính ổn định (phần tử bằng nhau giữ nguyên thứ tự gốc) và dùng nó để sắp xếp theo nhiều khóa bằng các lượt xếp từ khóa phụ tới khóa chính.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.4",
      "2.9",
      "2.7",
      "2.8"
     ],
     "misconception": {
      "right": "Ngược lại: xếp khóa phụ trước, khóa chính sau. Lượt khóa chính ổn định gom các nhóm lại mà vẫn giữ thứ tự khóa phụ bên trong mỗi nhóm.",
      "wrong": "Sắp xếp theo nhiều khóa thì xếp khóa chính trước, khóa phụ sau mới đúng thứ tự ưu tiên."
     },
     "model": "stableMultiKey",
     "predict": {
      "answer": 0,
      "explain": "Hai bạn bằng nhau ở cả hai khóa nên không lượt nào có lí do đổi chỗ họ; sắp xếp ổn định giữ nguyên thứ tự đăng kí: An trước Em.",
      "options": [
       "An, vì thứ tự gốc được giữ ở mọi lượt",
       "Em, vì tên ngắn hơn",
       "Không đoán được, tùy thuật toán"
      ],
      "q": "An và Em cùng lớp 4A, cùng 8 điểm, An đăng kí trước Em. Sau khi xếp ổn định theo điểm rồi theo lớp, ai đứng trước?"
     },
     "sample": {
      "formula": "Hai lượt xếp ổn định, mỗi lượt O(n log n) với trộn hoặc O(n) với đếm. Tổng quát: k khóa cần k lượt từ khóa phụ nhất tới khóa chính nhất.",
      "frames": [
       {
        "caption": "An đăng kí trước Em; cả hai cùng lớp 4A, cùng 8 điểm.",
        "head": [
         "Tên",
         "Lớp",
         "Điểm"
        ],
        "hi": [
         0,
         4
        ],
        "items": [
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ]
        ],
        "label": "Hình A — Danh sách gốc theo thứ tự đăng kí",
        "rows": [
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "9 điểm: Bình, Chi, Phúc giữ thứ tự gốc; 8 điểm: An trước Em.",
        "head": [
         "Tên",
         "Lớp",
         "Điểm"
        ],
        "hi": [
         3,
         4
        ],
        "items": [
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ],
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ]
        ],
        "label": "Hình B — Lượt 1: xếp ổn định theo điểm giảm dần",
        "rows": [
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ],
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Lớp 4A gom lên trước: Chi, An, Em giữ nguyên thứ tự điểm của lượt 1.",
        "head": [
         "Tên",
         "Lớp",
         "Điểm"
        ],
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ]
        ],
        "label": "Hình C — Lượt 2: xếp ổn định theo lớp",
        "rows": [
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "4A: 9, 8, 8 (An trước Em). 4B: 9, 9, 7 (Bình trước Phúc như lúc đăng kí).",
        "head": [
         "Tên",
         "Lớp",
         "Điểm"
        ],
        "hi": [
         3,
         4
        ],
        "items": [
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ]
        ],
        "label": "Hình Z — Đúng cả hai khóa và thứ tự gốc",
        "rows": [
         [
          "Chi",
          "4A",
          "9"
         ],
         [
          "An",
          "4A",
          "8"
         ],
         [
          "Em",
          "4A",
          "8"
         ],
         [
          "Bình",
          "4B",
          "9"
         ],
         [
          "Phúc",
          "4B",
          "9"
         ],
         [
          "Dũng",
          "4B",
          "7"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "ds = [(An,4A,8),(Binh,4B,9),(Chi,4A,9),(Dung,4B,7),(Em,4A,8),(Phuc,4B,9)]",
      "output": "Theo điểm: Binh, Chi, Phuc, An, Em, Dung\nTheo lớp: Chi, An, Em, Binh, Phuc, Dung",
      "problem": "Sáu bạn (tên, lớp, điểm): An 4A 8; Bình 4B 9; Chi 4A 9; Dũng 4B 7; Em 4A 8; Phúc 4B 9. Xếp theo lớp tăng dần, trong lớp điểm giảm dần, cùng lớp cùng điểm giữ thứ tự gốc.",
      "proof": "Sau lượt điểm, danh sách đúng thứ tự điểm và ổn định. Lượt lớp ổn định chỉ gom 4A trước 4B, trong mỗi lớp giữ nguyên thứ tự lượt trước nên điểm vẫn giảm dần và bạn bằng điểm giữ thứ tự gốc. Kiểm chứng bảng Z thỏa cả ba yêu cầu.",
      "pseudo": "xếp ổn định theo khóa phụ nhất\n...\nxếp ổn định theo khóa chính nhất\n(phần tử bằng nhau giữ nguyên thứ tự trước mỗi lượt)",
      "python": "ds = [(\"An\", \"4A\", 8), (\"Binh\", \"4B\", 9), (\"Chi\", \"4A\", 9),\n      (\"Dung\", \"4B\", 7), (\"Em\", \"4A\", 8), (\"Phuc\", \"4B\", 9)]\nds.sort(key=lambda x: -x[2])\nprint(\"Theo điểm:\", \", \".join(x[0] for x in ds))\nds.sort(key=lambda x: x[1])\nprint(\"Theo lớp:\", \", \".join(x[0] for x in ds))",
      "scratch": "khi bấm cờ xanh\nnói [Xếp ổn định theo điểm trước, rồi xếp ổn định theo lớp. Cùng lớp cùng điểm giữ thứ tự đăng kí.]",
      "table": {
       "head": [
        "Lượt",
        "Khóa xếp",
        "Thứ tự sau lượt"
       ],
       "rows": [
        [
         "0 (gốc)",
         "Đăng kí",
         "An, Bình, Chi, Dũng, Em, Phúc"
        ],
        [
         "1",
         "Điểm giảm dần (phụ)",
         "Bình, Chi, Phúc, An, Em, Dũng"
        ],
        [
         "2",
         "Lớp tăng dần (chính)",
         "Chi, An, Em, Bình, Phúc, Dũng"
        ]
       ]
      },
      "variant": "Thêm khóa thứ ba: trong cùng lớp cùng điểm, tên theo thứ tự chữ cái. Thứ tự các lượt phải là tên, điểm, lớp — kiểm chứng bằng chương trình."
     },
     "scenario": "Bảng điểm có 6 bạn thuộc hai lớp 4A, 4B. Cô muốn danh sách xếp theo lớp trước, trong mỗi lớp điểm cao đứng trước, và hai bạn cùng lớp cùng điểm thì giữ thứ tự đăng kí ban đầu. Cách làm: xếp ổn định theo điểm giảm dần trước (khóa phụ), rồi xếp ổn định theo lớp (khóa chính). Lượt sau không phá thứ tự điểm trong cùng lớp nhờ tính ổn định.",
     "slug": "sap-xep-on-dinh-nhieu-khoa",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Sort nhiều khóa bằng key và tính ổn định của Python là kĩ năng Bảng A dùng hằng ngày."
      },
      {
       "bang": "M1",
       "why": "Thứ tự ưu tiên khóa chính–phụ là lập luận thứ tự từ điển trong toán."
      }
     ],
     "title": "Sắp xếp ổn định và nhiều khóa"
    },
    {
     "code": "2.12",
     "exercises": [
      {
       "hint": "2 dây: 1 bộ so sánh, 1 tầng. 4 dây: 5 bộ so sánh (0,1)(2,3)(0,2)(1,3)(1,2), xếp thành 3 tầng.",
       "level": "Dễ",
       "task": "Mạng 2 dây cần mấy bộ so sánh? Mạng 4 dây Batcher cần mấy bộ so sánh và mấy tầng?"
      },
      {
       "hint": "16 dãy, tất cả ra dạng một số 0 rồi tới các số 1. Theo nguyên lí 0–1, mạng đúng cho mọi số.",
       "level": "Trung bình",
       "task": "Viết chương trình Python chạy mạng 4 dây trên mọi dãy 0/1 độ dài 4 và kiểm tra đầu ra đã sắp xếp."
      },
      {
       "hint": "Các bước cố định, không rẽ nhánh theo dữ liệu, nhiều bộ so sánh chạy đồng thời. Phần cứng chế tạo sẵn các bộ so sánh; GPU chạy hàng nghìn bộ cùng lúc.",
       "level": "Nâng cao",
       "task": "Vì sao mạng so sánh hợp với phần cứng và GPU hơn sắp xếp trộn thông thường?"
      },
      {
       "hint": "Trộn cần tối đa 17 lần so sánh cho 8 phần tử, ít hơn 19. Nhưng mạng chỉ cần 6 nhịp song song và không rẽ nhánh, thắng khi có phần cứng song song.",
       "level": "Chuyên sâu",
       "task": "So sánh 19 bộ so sánh của mạng 8 dây với số so sánh của trộn hai nửa trên 8 phần tử. Vì sao mạng vẫn đáng dùng dù nhiều so sánh hơn?"
      }
     ],
     "goal": "Sắp xếp bằng một mạng cố định các bộ so sánh trên các dây song song: cùng một mạng chạy cho mọi dữ liệu, nhiều bộ so sánh không chung dây chạy đồng thời.",
     "grades": [
      5
     ],
     "links": [
      "2.4",
      "2.6",
      "4.4"
     ],
     "misconception": {
      "right": "Mạng là cố định theo số dây, không phụ thuộc giá trị. Mọi dãy 8 số đều đi qua đúng 19 bộ so sánh ấy và ra đã sắp xếp — đó là sức mạnh để chế tạo phần cứng.",
      "wrong": "Mạng so sánh phải thay đổi theo dữ liệu, dữ liệu khác nhau cần mạng khác nhau."
     },
     "model": "sortingNetwork",
     "predict": {
      "answer": 0,
      "explain": "Bộ so sánh luôn đưa số nhỏ lên dây trên và số lớn xuống dây dưới: 4 lên dây 2, 9 xuống dây 5.",
      "options": [
       "4 (số nhỏ đi dây trên)",
       "9 (giữ nguyên)",
       "Không xác định"
      ],
      "q": "Một bộ so sánh nối dây 2 và dây 5 nhận hai số 9 (dây 2) và 4 (dây 5). Sau bộ so sánh, dây 2 mang số nào?"
     },
     "sample": {
      "formula": "Mạng 8 dây: 19 bộ so sánh, 6 tầng song song. Tổng quát mạng Batcher n dây có O(n log²n) bộ so sánh và O(log²n) tầng. Chạy tuần tự tốn 19 phép so sánh; chạy song song chỉ 6 nhịp.",
      "frames": [
       {
        "caption": "Dãy vào [5, 2, 8, 1, 7, 3, 6, 4], mỗi số một dây.",
        "hi": [
         0,
         1
        ],
        "items": [
         5,
         2,
         8,
         1,
         7,
         3,
         6,
         4
        ],
        "label": "Hình A — Tám số vào tám dây",
        "type": "array"
       },
       {
        "caption": "Bốn bộ so sánh chạy cùng lúc: (5,2)→(2,5), (8,1)→(1,8), (7,3)→(3,7), (6,4)→(4,6).",
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         2,
         5,
         1,
         8,
         3,
         7,
         4,
         6
        ],
        "label": "Hình B — Tầng đầu: so các cặp kề nhau",
        "type": "array"
       },
       {
        "caption": "Sau các tầng trộn chẵn–lẻ, số nhỏ dồn về các dây trên, số lớn về dây dưới.",
        "hi": [
         2,
         4
        ],
        "items": [
         1,
         3,
         2,
         5,
         4,
         7,
         6,
         8
        ],
        "label": "Hình C — Giữa mạng, hai nửa đã gần xếp",
        "type": "array"
       },
       {
        "caption": "19 bộ so sánh trong 6 tầng song song cho [1, 2, 3, 4, 5, 6, 7, 8].",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "items": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "label": "Hình Z — Ra khỏi mạng đã tăng dần",
        "type": "array"
       }
      ],
      "input": "a = [5, 2, 8, 1, 7, 3, 6, 4], 19 bo so sanh",
      "output": "[1, 2, 3, 4, 5, 6, 7, 8]\nBộ so sánh: 19, tầng song song: 6",
      "problem": "Cho dãy [5, 2, 8, 1, 7, 3, 6, 4] đi qua mạng so sánh Batcher 8 dây gồm 19 bộ so sánh. Ghi dãy ra và số tầng song song.",
      "proof": "Mạng Batcher trộn chẵn–lẻ đã được chứng minh sắp xếp đúng mọi đầu vào; nguyên lí 0–1 nói chỉ cần kiểm tra các dãy gồm toàn 0 và 1 là đủ kết luận cho mọi số. Với dãy mẫu, chạy đủ 19 bộ so sánh cho dãy tăng dần và đủ 8 số gốc.",
      "pseudo": "LẶP QUA từng bộ so sánh (i, j) của mạng cố định:\n    NẾU a[i] > a[j]: đổi chỗ a[i], a[j]\n(các bộ so sánh cùng tầng chạy đồng thời được)",
      "python": "a = [5, 2, 8, 1, 7, 3, 6, 4]\nbo_so_sanh = [(0,1),(2,3),(0,2),(1,3),(1,2),(4,5),(6,7),(4,6),(5,7),(5,6),\n              (0,4),(2,6),(2,4),(1,5),(3,7),(3,5),(1,2),(3,4),(5,6)]\nfor i, j in bo_so_sanh:\n    if a[i] > a[j]:\n        a[i], a[j] = a[j], a[i]\nprint(a)\nprint(\"Bộ so sánh:\", str(len(bo_so_sanh)) + \", tầng song song: 6\")",
      "scratch": "khi bấm cờ xanh\nđặt [i v] thành (1)\nlặp lại (19) lần\n  nếu <(mục (dây trên của bộ so sánh i) của [a v]) > (mục (dây dưới của bộ so sánh i) của [a v])> thì\n    đổi chỗ hai mục đó của [a v]\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Tầng",
        "Bộ so sánh chạy đồng thời",
        "Ghi chú"
       ],
       "rows": [
        [
         "1",
         "(0,1) (2,3) (4,5) (6,7)",
         "Xếp các cặp kề"
        ],
        [
         "2",
         "(0,2) (1,3) (4,6) (5,7)",
         "Trộn trong mỗi nửa"
        ],
        [
         "3",
         "(1,2) (5,6) (0,4) (3,7)",
         "Hai nửa đã xếp, bắt đầu trộn"
        ],
        [
         "4",
         "(2,6) (1,5) (3,4)",
         "Trộn chẵn–lẻ"
        ],
        [
         "5",
         "(2,4) (3,5)",
         "Chỉnh các dây giữa"
        ],
        [
         "6",
         "(1,2) (5,6)",
         "Chỉnh cuối, dãy tăng dần"
        ]
       ]
      },
      "variant": "Kiểm chứng nguyên lí 0–1: chạy mạng trên mọi dãy 0/1 độ dài 8 (256 dãy) bằng chương trình và xác nhận tất cả đều ra dạng 0...0 1...1."
     },
     "scenario": "Tám bạn đứng thành tám dây ngang. Một bộ so sánh nối hai dây: bạn nhỏ hơn đi dây trên, bạn lớn hơn đi dây dưới, đổi chỗ nếu cần. Mạng Batcher cho 8 dây có 19 bộ so sánh xếp thành 6 tầng; trong một tầng các bộ so sánh không chung dây nên chạy cùng lúc được. Điều kì diệu: mạng cố định này sắp xếp đúng mọi dãy 8 số, không cần biết trước dữ liệu, nên phần cứng và xử lí song song rất thích.",
     "slug": "mang-so-sanh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Danh sách cặp chỉ số cố định và vòng lặp đổi chỗ là bài Python gọn; kiểm chứng 256 dãy 0/1 là bài nâng cao đẹp."
      },
      {
       "bang": "M1",
       "why": "Nguyên lí 0–1 và đếm tầng song song là tư duy tổ hợp, chứng minh bằng kiểm tra hữu hạn."
      }
     ],
     "title": "Mạng so sánh — sắp xếp song song theo dây"
    },
    {
     "code": "2.13",
     "exercises": [
      {
       "hint": "Số nhỏ hơn 3 là 1 về trái: [1, 3, 7, 4] sau khi đổi trục vào chỗ, trục 3 ở vị trí 1, đúng là phần tử nhỏ thứ hai.",
       "level": "Dễ",
       "task": "Dãy [4, 1, 7, 3] phân hoạch quanh trục 3 (phần tử cuối) cho dãy nào, trục ở vị trí mấy?"
      },
      {
       "hint": "Dãy đã xếp [3, 5, 7, 9, 12, 15], phần tử nhỏ thứ ba là 7.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm phần tử nhỏ thứ ba của [12, 5, 9, 3, 15, 7] bằng Quickselect."
      },
      {
       "hint": "Sắp xếp nhanh xử lí cả hai phía sau phân hoạch; Quickselect bỏ một phía. Tổng công việc trung bình là n + n/2 + n/4 + ... < 2n.",
       "level": "Nâng cao",
       "task": "Vì sao Quickselect trung bình O(n) còn sắp xếp nhanh O(n log n), dù cùng dùng phân hoạch?"
      },
      {
       "hint": "Trục phần tử giữa của dãy đã xếp chia đoạn gần một nửa mỗi lần, tổng O(n). Trục cuối luôn là lớn nhất, đoạn chỉ giảm một phần tử mỗi lần, thành O(n²).",
       "level": "Chuyên sâu",
       "task": "Thiết kế cách chọn trục tránh trường hợp xấu khi dãy đã sắp xếp sẵn, và giải thích vì sao trục là phần tử giữa tốt hơn phần tử cuối trong trường hợp đó."
      }
     ],
     "goal": "Tìm phần tử nhỏ thứ k mà không sắp xếp toàn bộ dãy, bằng cách phân hoạch quanh một trục như chia trục nhanh rồi chỉ đi vào phía chứa đáp án.",
     "grades": [
      5
     ],
     "links": [
      "2.5",
      "2.6",
      "3.2",
      "6.6"
     ],
     "misconception": {
      "right": "Phân hoạch cho biết trục đứng đúng vị trí thứ mấy; chỉ phía chứa vị trí k mới cần xét tiếp. Trung bình Quickselect tốn O(n), nhanh hơn sắp xếp O(n log n).",
      "wrong": "Muốn biết phần tử thứ k bắt buộc phải sắp xếp toàn bộ dãy trước."
     },
     "model": "quickselect",
     "predict": {
      "answer": 0,
      "explain": "Trục 5 đã đúng vị trí 3 của nó trong dãy đã xếp. Vị trí 4 nằm bên phải trục, phía trái gồm các số nhỏ hơn chắc chắn không chứa đáp án nên bỏ qua.",
      "options": [
       "Phía phải của trục (vị trí 4–7)",
       "Phía trái của trục",
       "Cả hai phía như sắp xếp nhanh"
      ],
      "q": "Sau phân hoạch quanh trục 5, dãy thành [3, 1, 2, 5, 8, 7, 6, 9]. Muốn tìm phần tử nhỏ thứ năm (vị trí 4), đi tiếp phía nào?"
     },
     "sample": {
      "formula": "Mỗi phân hoạch tốn độ dài đoạn hiện tại; đoạn thu hẹp dần nên trung bình O(n). Xấu nhất O(n²) khi trục luôn là phần tử cực trị. Bài mẫu: 7 + 3 + 2 = 12 lần so sánh, ít hơn sắp xếp cả dãy.",
      "frames": [
       {
        "caption": "Chọn trục là phần tử cuối 5 để phân hoạch.",
        "hi": [
         7
        ],
        "items": [
         9,
         3,
         7,
         1,
         8,
         2,
         6,
         5
        ],
        "label": "Hình A — Tám điểm, cần phần tử nhỏ thứ năm",
        "pointers": {
         "trục": 7
        },
        "type": "array"
       },
       {
        "caption": "Nhỏ hơn 5 về trái, lớn hơn về phải: [3, 1, 2, 5, 8, 7, 6, 9]. Trục 5 ở vị trí 3, đáp án vị trí 4 ở phía phải.",
        "dim": [
         0,
         1,
         2
        ],
        "hi": [
         3
        ],
        "items": [
         3,
         1,
         2,
         5,
         8,
         7,
         6,
         9
        ],
        "label": "Hình B — Phân hoạch quanh 5",
        "type": "array"
       },
       {
        "caption": "Đoạn [8, 7, 6, 9] trục 9 về cuối vị trí 7, đáp án vẫn ở phía trái của trục này.",
        "dim": [
         0,
         1,
         2,
         3
        ],
        "hi": [
         7
        ],
        "items": [
         3,
         1,
         2,
         5,
         8,
         7,
         6,
         9
        ],
        "label": "Hình C — Phân hoạch phía phải quanh 9",
        "type": "array"
       },
       {
        "caption": "Phân hoạch đoạn [8, 7, 6] quanh 6: 6 về vị trí 4. Phần tử nhỏ thứ năm là 6, tổng 12 lần so sánh.",
        "done": [
         4
        ],
        "items": [
         3,
         1,
         2,
         5,
         6,
         7,
         8,
         9
        ],
        "label": "Hình Z — Trục 6 rơi đúng vị trí 4",
        "type": "array"
       }
      ],
      "input": "a = [9, 3, 7, 1, 8, 2, 6, 5], k = 5 (vi tri 4)",
      "output": "Phần tử nhỏ thứ 5: 6\nSo sánh với trục: 12",
      "problem": "Tìm phần tử nhỏ thứ năm của [9, 3, 7, 1, 8, 2, 6, 5] bằng Quickselect, đếm số lần so sánh với trục.",
      "proof": "Sau phân hoạch, trục đứng đúng vị trí của nó trong dãy đã sắp xếp và mọi phần tử trái nhỏ hơn, phải lớn hơn. Nếu vị trí trục nhỏ hơn k − 1, đáp án nằm phía phải; lớn hơn thì phía trái. Thu hẹp đoạn giữ nguyên đáp án cho tới khi trục rơi đúng vị trí k − 1: trục 6 ở vị trí 4 là phần tử nhỏ thứ năm.",
      "pseudo": "LẶP:\n    phân hoạch đoạn quanh trục, trục về vị trí p\n    NẾU p = k − 1: trục là đáp án, DỪNG\n    NẾU p < k − 1: xét tiếp đoạn phải\n    NGƯỢC LẠI: xét tiếp đoạn trái",
      "python": "a = [9, 3, 7, 1, 8, 2, 6, 5]\nk = 4\nso_sanh = 0\nlo, hi = 0, len(a) - 1\nwhile True:\n    truc = a[hi]\n    i = lo\n    for j in range(lo, hi):\n        so_sanh = so_sanh + 1\n        if a[j] < truc:\n            a[i], a[j] = a[j], a[i]\n            i = i + 1\n    a[i], a[hi] = a[hi], a[i]\n    if i == k:\n        break\n    if i < k:\n        lo = i + 1\n    else:\n        hi = i - 1\nprint(\"Phần tử nhỏ thứ 5:\", a[k])\nprint(\"So sánh với trục:\", so_sanh)",
      "scratch": "khi bấm cờ xanh\nnói [Phân hoạch quanh trục, trục đúng vị trí thứ mấy thì chỉ đi vào phía chứa vị trí k.]",
      "table": {
       "head": [
        "Phân hoạch",
        "Đoạn xét",
        "Trục về vị trí",
        "So sánh",
        "Đi tiếp"
       ],
       "rows": [
        [
         "1",
         "[9, 3, 7, 1, 8, 2, 6, 5]",
         "5 → vị trí 3",
         "7",
         "Phải (vị trí 4–7)"
        ],
        [
         "2",
         "[8, 7, 6, 9]",
         "9 → vị trí 7",
         "3",
         "Trái (vị trí 4–6)"
        ],
        [
         "3",
         "[8, 7, 6]",
         "6 → vị trí 4",
         "2",
         "Đúng đích, dừng"
        ],
        [
         "Tổng",
         "—",
         "Đáp án 6",
         "12",
         "—"
        ]
       ]
      },
      "variant": "Tìm trung vị của dãy 101 số, hoặc phần tử lớn thứ ba bằng cách đổi k. Thử trục luôn là phần tử đầu trên dãy đã sắp xếp để thấy trường hợp xấu O(n²)."
     },
     "scenario": "Tám bạn có điểm 9, 3, 7, 1, 8, 2, 6, 5. Cô chỉ cần biết điểm nhỏ thứ năm (điểm trung vị dưới) để chia nhóm, không cần xếp hạng cả lớp. Quickselect chọn trục 5 phân hoạch dãy: ba số nhỏ hơn 5 về trái, các số lớn hơn về phải, trục 5 đứng ở vị trí 3. Đáp án ở vị trí 4 nằm phía phải nên chỉ xét tiếp phía phải, bỏ hẳn phía trái đã chắc chắn không chứa đáp án.",
     "slug": "chon-phan-tu-thu-k",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Phân hoạch Lomuto và vòng lặp thu hẹp đoạn là bài Python nâng cao của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Tổng n + n/2 + n/4 + ... < 2n là lập luận chuỗi hình học trực quan."
      }
     ],
     "title": "Chọn phần tử thứ k — Quickselect"
    }
   ],
   "slug": "sap-xep",
   "status": "sau",
   "tag": "Đưa mọi thứ vào đúng chỗ"
  },
  {
   "color": "#2563eb",
   "desc": "Tìm tuần tự, nhị phân, nhảy khối, nội suy, Boyer–Moore, KMP, bộ lọc Bloom và cây tiền tố Trie: mỗi cách đánh đổi khác nhau giữa thời gian và bộ nhớ.",
   "id": 3,
   "name": "Tìm kiếm",
   "nodes": [
    {
     "code": "3.1",
     "exercises": [
      {
       "hint": "Đếm cả lần so sánh trúng đích, và dừng ngay khi tìm thấy.",
       "level": "Dễ",
       "task": "Cho dãy [5, 9, 2, 7, 4]. Tìm số 7 bằng tìm kiếm tuần tự: ghi lại từng lần so sánh và cho biết tổng số lần."
      },
      {
       "hint": "Dùng công thức xấu nhất n và trung bình (n + 1) / 2 với n = 40.",
       "level": "Trung bình",
       "task": "Một danh sách có 40 tên chưa sắp xếp. Trường hợp xấu nhất khi tìm một tên cần bao nhiêu lần so sánh? Nếu tên chắc chắn có mặt và vị trí nào cũng có khả năng như nhau, trung bình cần bao nhiêu lần?"
      },
      {
       "hint": "Quét hết dãy, mỗi lần gặp x thì cập nhật lại vị trí đã lưu.",
       "level": "Nâng cao",
       "task": "Viết chương trình Python tìm số x trong dãy nhưng trả về vị trí của lần xuất hiện cuối cùng thay vì lần đầu tiên. Giải thích vì sao chương trình này không được dừng sớm."
      },
      {
       "hint": "Viết tổng chi phí của mỗi chiến lược theo n và q rồi giải bất đẳng thức để tìm ngưỡng của q.",
       "level": "Chuyên sâu",
       "task": "Một dãy có n phần tử được tìm kiếm q lần. So sánh hai chiến lược: (1) để nguyên và tìm tuần tự mỗi lần; (2) sắp xếp một lần rồi tìm nhị phân mỗi lần. Hãy lập luận khi nào chiến lược 2 bắt đầu có lợi, dựa trên chi phí sắp xếp khoảng n·log2(n) lần so sánh."
      }
     ],
     "goal": "Hiểu cách rà từng phần tử từ đầu đến cuối, đếm đúng số lần so sánh và biết khi nào cách tìm đơn giản này vẫn là lựa chọn hợp lí.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.2",
      "3.3",
      "7.1",
      "1.3"
     ],
     "misconception": {
      "right": "Thuật toán dừng ngay khi gặp phần tử cần tìm. Chỉ khi phần tử không có trong dãy, hoặc nằm ở cuối, ta mới phải kiểm tra toàn bộ n phần tử.",
      "wrong": "Tìm tuần tự luôn phải kiểm tra mọi phần tử, kể cả khi đã tìm thấy."
     },
     "model": "linearSearch",
     "predict": {
      "answer": 1,
      "explain": "Ta kiểm tra lần lượt 14, 27, 8, 35, 19 rồi 42: đúng 6 lần so sánh. Gặp được mục tiêu thì dừng, không cần kiểm tra 11 và 30 ở phía sau.",
      "options": [
       "5 lần, vì 42 đứng sau 5 số",
       "6 lần, vì phải kiểm tra cả chính số 42",
       "8 lần, vì lúc nào cũng phải rà hết dãy"
      ],
      "q": "Với dãy 14, 27, 8, 35, 19, 42, 11, 30, tìm số 42 bằng cách rà từ trái sang phải cần bao nhiêu lần so sánh?"
     },
     "sample": {
      "formula": "Nếu phần tử cần tìm ở vị trí k (đếm từ 1) thì số lần so sánh là k. Trường hợp xấu nhất là n lần (phần tử ở cuối hoặc không có); nếu phần tử chắc chắn có mặt và mọi vị trí đều có khả năng như nhau, số lần so sánh trung bình là (n + 1) / 2. Với n = 8: xấu nhất 8 lần, trung bình 4,5 lần.",
      "frames": [
       {
        "caption": "Dãy chưa có thứ tự nên không thể nhảy cóc; con trỏ bắt đầu ở 14, phần tử thứ nhất.",
        "hi": [
         0
        ],
        "items": [
         14,
         27,
         8,
         35,
         19,
         42,
         11,
         30
        ],
        "label": "Hình A — Dãy ban đầu, bắt đầu từ phần tử đầu tiên",
        "type": "bars"
       },
       {
        "caption": "14 ≠ 42, 27 ≠ 42, 8 ≠ 42: đã dùng 3 lần so sánh và loại được 3 phần tử đầu.",
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         14,
         27,
         8,
         35,
         19,
         42,
         11,
         30
        ],
        "label": "Hình B — Ba lần kiểm tra đầu đều chưa trúng",
        "type": "bars"
       },
       {
        "caption": "35 ≠ 42 và 19 ≠ 42 là lần so sánh thứ 4 và 5; phần tử thứ 6 chính là 42.",
        "hi": [
         3,
         4,
         5
        ],
        "items": [
         14,
         27,
         8,
         35,
         19,
         42,
         11,
         30
        ],
        "label": "Hình C — Rà tiếp 35, 19 rồi chạm tới 42",
        "type": "bars"
       },
       {
        "caption": "Tổng cộng 6 lần so sánh. Hai phần tử 11 và 30 phía sau không cần kiểm tra nữa.",
        "hi": [
         5
        ],
        "items": [
         14,
         27,
         8,
         35,
         19,
         42,
         11,
         30
        ],
        "label": "Hình Z — Tìm thấy ở vị trí 6, dừng ngay",
        "type": "bars"
       }
      ],
      "input": "dãy = [14, 27, 8, 35, 19, 42, 11, 30]; x = 42",
      "output": "Vị trí (đếm từ 1): 6\nSố lần so sánh: 6",
      "problem": "Cho dãy chưa sắp xếp [14, 27, 8, 35, 19, 42, 11, 30]. Hãy tìm số 42 bằng tìm kiếm tuần tự, cho biết vị trí (đếm từ 1) và số lần so sánh.",
      "proof": "Mỗi phần tử đứng trước vị trí k phải được kiểm tra đúng một lần để biết nó không phải mục tiêu, rồi kiểm tra chính phần tử ở vị trí k: tổng cộng k lần. Trung bình cộng của các vị trí 1, 2, …, n là (1 + 2 + … + n) / n = n(n + 1) / 2 / n = (n + 1) / 2. Nếu không tìm thấy, không có lí do gì để dừng sớm nên phải kiểm tra đủ n phần tử.",
      "pseudo": "đặt dem ← 0\nlặp i từ 0 đến n − 1:\n    dem ← dem + 1\n    nếu a[i] = x:\n        trả về vị trí i + 1 và dem\ntrả về \"không tìm thấy\" và dem",
      "python": "a = [14, 27, 8, 35, 19, 42, 11, 30]\nx = 42\ndem = 0\nvi_tri = -1\nfor i in range(len(a)):\n    dem += 1\n    if a[i] == x:\n        vi_tri = i\n        break\nprint(f\"Vị trí (đếm từ 1): {vi_tri + 1}\")\nprint(f\"Số lần so sánh: {dem}\")",
      "scratch": "khi bấm cờ xanh\nđặt [dem v] thành (0)\nđặt [i v] thành (1)\nđặt [tim_thay v] thành [sai]\nlặp lại cho đến khi <(i) > (độ dài của [dãy v])> hoặc <(tim_thay) = [đúng]>\n    thay đổi [dem v] một lượng (1)\n    nếu <(mục (i) của [dãy v]) = (x)> thì\n        đặt [tim_thay v] thành [đúng]\n        nói (kết hợp [Tìm thấy ở vị trí ] (i) [ sau ] (dem) [ lần so sánh]) trong (2) giây\n    không thì\n        thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Lần so sánh",
        "Vị trí",
        "Giá trị kiểm tra",
        "So với 42",
        "Kết quả"
       ],
       "rows": [
        [
         1,
         1,
         14,
         "14 ≠ 42",
         "Đi tiếp"
        ],
        [
         2,
         2,
         27,
         "27 ≠ 42",
         "Đi tiếp"
        ],
        [
         3,
         3,
         8,
         "8 ≠ 42",
         "Đi tiếp"
        ],
        [
         4,
         4,
         35,
         "35 ≠ 42",
         "Đi tiếp"
        ],
        [
         5,
         5,
         19,
         "19 ≠ 42",
         "Đi tiếp"
        ],
        [
         6,
         6,
         42,
         "42 = 42",
         "Tìm thấy, dừng"
        ]
       ]
      },
      "variant": "Giữ nguyên dãy nhưng tìm số 30 (ở cuối, cần 8 lần so sánh) rồi tìm số 99 (không có mặt, cũng cần 8 lần so sánh). So sánh hai trường hợp: cùng số bước nhưng kết luận khác nhau."
     },
     "scenario": "Thầy có 8 thẻ số chưa sắp xếp và cần tìm thẻ 42. Vì chưa biết thứ tự, em chỉ có thể lật từng thẻ từ trái sang phải cho đến khi gặp đúng thẻ.",
     "slug": "tim-tuan-tu",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Luyện vòng lặp, điều kiện dừng sớm và đếm bước trong Python."
      },
      {
       "bang": "D1",
       "why": "Dùng danh sách và vòng lặp trong Scratch để rà từng mục, rất hợp với bài tìm một tên hoặc một số trong danh sách."
      }
     ],
     "title": "Tìm tuần tự"
    },
    {
     "code": "3.2",
     "exercises": [
      {
       "hint": "Bắt đầu ở giữa của 1–16 là 8, rồi thu hẹp khoảng sau mỗi câu trả lời.",
       "level": "Dễ",
       "task": "Số bí mật nằm trong 1–16. Viết đường đi đoán theo tìm kiếm nhị phân nếu số bí mật là 11, và cho biết số lần đoán."
      },
      {
       "hint": "2.048 = 2^11 nên số lần tối đa là 11 + 1.",
       "level": "Trung bình",
       "task": "Một cuốn từ điển có 2.048 trang. Dùng tìm kiếm nhị phân theo số trang, tối đa cần mở bao nhiêu lần để tới đúng trang? Giải thích bằng phép chia đôi."
      },
      {
       "hint": "Làm việc với chỉ số lo, hi của dãy thay vì giá trị; trường hợp 20 sẽ kết thúc khi lo > hi.",
       "level": "Nâng cao",
       "task": "Cho dãy đã sắp xếp [3, 7, 11, 18, 25, 31, 42, 56]. Viết chương trình Python tìm số 25 và số 20 bằng tìm kiếm nhị phân, in ra các chỉ số mid đã xét trong từng trường hợp."
      },
      {
       "hint": "Mỗi lần đoán hụt chia khoảng thành hai phần; đếm số lượng số bí mật tối đa mà cây quyết định sâu 6 có thể phân biệt được: 2^6 − 1 = 63 < 100.",
       "level": "Chuyên sâu",
       "task": "Chứng minh rằng không một chiến lược đoán nào (kể cả không đoán ở giữa) có thể bảo đảm tìm ra số bí mật trong 1–100 với tối đa 6 lần đoán, khi máy chỉ trả lời lớn hơn / nhỏ hơn / đúng."
      }
     ],
     "goal": "Hiểu vì sao dãy đã sắp xếp cho phép loại một nửa khoảng tìm sau mỗi lần đoán, và đếm đúng số lần đoán tối đa bằng logarit cơ số 2.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.1",
      "4.4",
      "2.6",
      "3.4"
     ],
     "misconception": {
      "right": "Chỉ khi dãy đã sắp xếp, một lần so sánh mới cho biết mục tiêu nằm ở nửa trái hay nửa phải. Dãy chưa sắp xếp thì nửa bị loại vẫn có thể chứa mục tiêu, nên kết luận sẽ sai.",
      "wrong": "Tìm kiếm nhị phân dùng được trên mọi dãy, kể cả dãy chưa sắp xếp."
     },
     "model": "binarySearch",
     "predict": {
      "answer": 0,
      "explain": "Giữa của 1–100 là 50 (73 lớn hơn), giữa của 51–100 là 75 (73 nhỏ hơn), giữa của 51–74 là 62, giữa của 63–74 là 68, giữa của 69–74 là 71, giữa của 72–74 là 73. Tổng cộng 6 lần đoán.",
      "options": [
       "50 → 75 → 62 → 68 → 71 → 73",
       "50 → 75 → 63 → 69 → 72 → 73",
       "50 → 25 → 37 → 43 → 46 → 48"
      ],
      "q": "Số bí mật là 73 trong khoảng 1–100. Nếu luôn đoán số ở giữa khoảng còn lại, dãy lần đoán nào là đúng?"
     },
     "sample": {
      "formula": "Với n phần tử đã sắp xếp, số lần đoán tối đa là ⌊log2(n)⌋ + 1. Với n = 100: ⌊log2(100)⌋ + 1 = 6 + 1 = 7, cũng bằng ⌈log2(101)⌉ = 7. Bài mẫu dùng 6 lần vì gặp may ở lần đoán cuối của khoảng 3 số.",
      "frames": [
       {
        "caption": "Đoán 50: 73 lớn hơn nên toàn bộ nửa 1–50 bị loại, khoảng còn lại là 51–100 (50 số).",
        "hi": 100,
        "items": [
         "lo = 1",
         "mid = 50",
         "hi = 100"
        ],
        "label": "Hình A — Đoán giữa khoảng 1–100",
        "lo": 1,
        "max": 100,
        "mid": 50,
        "min": 1,
        "target": 73,
        "type": "interval"
       },
       {
        "caption": "75 quá lớn nên hi hạ xuống 74; giữa của 51–74 là 62, còn nhỏ nên lo nâng lên 63. Khoảng còn 63–74 (12 số).",
        "hi": 74,
        "items": [
         "lo = 51",
         "mid = 75 → 62",
         "hi = 74"
        ],
        "label": "Hình B — Đoán 75 rồi 62, khoảng co lại nhanh",
        "lo": 51,
        "max": 100,
        "mid": 62,
        "min": 1,
        "target": 73,
        "type": "interval"
       },
       {
        "caption": "Giữa của 63–74 là 68 (còn nhỏ, lo = 69); giữa của 69–74 là 71 (còn nhỏ, lo = 72). Khoảng còn 72–74 (3 số).",
        "hi": 74,
        "items": [
         "lo = 69",
         "mid = 71",
         "hi = 74"
        ],
        "label": "Hình C — Đoán 68 rồi 71",
        "lo": 69,
        "max": 100,
        "mid": 71,
        "min": 1,
        "target": 73,
        "type": "interval"
       },
       {
        "caption": "Giữa của 72–74 là 73: đúng số cần tìm. Tổng cộng 6 lần đoán, ít hơn giới hạn tối đa 7 lần.",
        "hi": 74,
        "items": [
         "lo = 72",
         "mid = 73",
         "hi = 74"
        ],
        "label": "Hình Z — Đoán 73, trúng đích sau 6 lần",
        "lo": 72,
        "max": 100,
        "mid": 73,
        "min": 1,
        "target": 73,
        "type": "interval"
       }
      ],
      "input": "khoảng [1, 100] đã sắp xếp; x = 73",
      "output": "Đường đi: 50 → 75 → 62 → 68 → 71 → 73\nSố lần đoán: 6",
      "problem": "Tìm số 73 trong các số nguyên từ 1 đến 100 đã sắp xếp tăng dần bằng tìm kiếm nhị phân (luôn lấy phần tử giữa, làm tròn xuống). Ghi lại đường đi các lần đoán và số lần đoán.",
      "proof": "Mỗi lần đoán không trúng loại bỏ ít nhất một nửa số ứng viên còn lại: kích thước khoảng đi theo dãy 100 → 50 → 24 → 12 → 6 → 3 → 1 (mỗi bước tối đa bằng một nửa làm tròn xuống của bước trước, trừ bước đầu). Sau k lần đoán hụt, còn tối đa n / 2^k ứng viên; muốn còn dưới 1 ứng viên cần 2^k > n, tức k > log2(n). Với n = 100, log2(100) ≈ 6,64 nên 7 lần đoán luôn đủ, và có số bí mật buộc phải dùng đủ 7 lần (ví dụ số 100 theo quy tắc lấy giữa làm tròn xuống).",
      "pseudo": "đặt lo ← 1, hi ← 100\nlặp khi lo ≤ hi:\n    mid ← (lo + hi) // 2\n    nếu mid = x: trả về \"tìm thấy\"\n    nếu mid < x: lo ← mid + 1\n    không thì: hi ← mid − 1\ntrả về \"không tìm thấy\"",
      "python": "lo, hi, x = 1, 100, 73\nduong_di = []\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    duong_di.append(mid)\n    if mid == x:\n        break\n    elif mid < x:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(\"Đường đi:\", \" → \".join(map(str, duong_di)))\nprint(\"Số lần đoán:\", len(duong_di))",
      "scratch": "khi bấm cờ xanh\nđặt [lo v] thành (1)\nđặt [hi v] thành (100)\nlặp lại cho đến khi <(lo) > (hi)>\n    đặt [mid v] thành (làm tròn xuống của (((lo) + (hi)) / (2)))\n    hỏi (kết hợp [Số bí mật có phải là ] (mid) [?]) và đợi\n    nếu <(trả lời) = [đúng]> thì\n        dừng [tất cả v]\n    nếu <(trả lời) = [lớn hơn]> thì\n        đặt [lo v] thành ((mid) + (1))\n    không thì\n        đặt [hi v] thành ((mid) - (1))",
      "table": {
       "head": [
        "Lần đoán",
        "lo",
        "hi",
        "mid = (lo + hi) // 2",
        "So với 73",
        "Khoảng còn lại"
       ],
       "rows": [
        [
         1,
         1,
         100,
         50,
         "50 < 73",
         "51–100"
        ],
        [
         2,
         51,
         100,
         75,
         "75 > 73",
         "51–74"
        ],
        [
         3,
         51,
         74,
         62,
         "62 < 73",
         "63–74"
        ],
        [
         4,
         63,
         74,
         68,
         "68 < 73",
         "69–74"
        ],
        [
         5,
         69,
         74,
         71,
         "71 < 73",
         "72–74"
        ],
        [
         6,
         72,
         74,
         73,
         "73 = 73",
         "Tìm thấy"
        ]
       ]
      },
      "variant": "Đổi số bí mật thành 100: đường đi là 50 → 75 → 88 → 94 → 97 → 99 → 100, đúng 7 lần — trường hợp xấu nhất. Thử tiếp với khoảng 1–1000: tối đa ⌊log2(1000)⌋ + 1 = 10 lần đoán."
     },
     "scenario": "Máy giấu một số nguyên từ 1 đến 100 và chỉ trả lời «lớn hơn», «nhỏ hơn» hoặc «đúng». Đoán khôn ngoan ở giữa khoảng còn lại giúp em chắc chắn tìm ra số rất nhanh.",
     "slug": "tim-kiem-nhi-phan",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bài toán đoán số và tìm trong dãy đã sắp xếp là dạng Python kinh điển: vòng lặp với hai biến biên lo, hi."
      },
      {
       "bang": "M1",
       "why": "Đếm số lần đoán tối đa cần lập luận chia đôi lặp lại và logarit cơ số 2, đúng chất toán – logic."
      },
      {
       "bang": "D1",
       "why": "Trò chơi đoán số trong Scratch dùng biến lo, hi và khối hỏi – đáp, rất hợp để dựng thành trò chơi tương tác."
      }
     ],
     "title": "Tìm kiếm nhị phân"
    },
    {
     "code": "3.3",
     "exercises": [
      {
       "hint": "Tính phần dư khi chia mỗi khóa cho 5.",
       "level": "Dễ",
       "task": "Bảng băm 5 ô, h(x) = x mod 5. Các khóa 7, 13, 22, 10 rơi vào những ô nào? Ô nào có va chạm?"
      },
      {
       "hint": "Cả bốn khóa đều đồng dư modulo 7; tìm khóa không có mặt phải rà hết chuỗi.",
       "level": "Trung bình",
       "task": "Chèn lần lượt 4, 11, 18, 25 vào bảng 7 ô với h(x) = x mod 7. Vẽ trạng thái bảng và đếm số lần so sánh khi tìm 25 và khi tìm 32 (không có mặt)."
      },
      {
       "hint": "Giữ nguyên cùng một tập khóa cho cả hai lần chạy để so sánh công bằng.",
       "level": "Nâng cao",
       "task": "Viết chương trình Python chèn 20 khóa ngẫu nhiên vào bảng 7 ô rồi in độ dài chuỗi dài nhất. Lặp lại với bảng 29 ô và so sánh. Giải thích bằng hệ số tải α."
      },
      {
       "hint": "Cộng chi phí các lần băm lại: n/2 + n/4 + n/8 + … < n, chia đều cho n lần chèn.",
       "level": "Chuyên sâu",
       "task": "Một bảng băm giữ hệ số tải α ≤ 0,75 bằng cách nhân đôi số ô và băm lại toàn bộ khi bảng quá đầy. Lập luận vì sao chi phí chèn trung bình vẫn là O(1) dù thỉnh thoảng phải băm lại n khóa."
      }
     ],
     "goal": "Hiểu hàm băm biến khóa thành địa chỉ ô, cách xử lí va chạm bằng chuỗi liên kết, và vì sao tra cứu trung bình gần như tức thì nhưng xấu nhất vẫn có thể chậm.",
     "grades": [
      5
     ],
     "links": [
      "3.1",
      "3.6",
      "7.1",
      "6.6"
     ],
     "misconception": {
      "right": "Khi số khóa nhiều hơn số ô, va chạm là không tránh khỏi (nguyên lí ngăn kéo). Tra cứu phải rà thêm trong chuỗi của ô; chỉ khi các khóa trải đều, chuỗi ngắn và chi phí trung bình mới gần hằng số.",
      "wrong": "Hàm băm tốt thì không bao giờ có va chạm, và tra cứu luôn chỉ cần đúng 1 bước."
     },
     "model": "hashTable",
     "predict": {
      "answer": 1,
      "explain": "12 mod 7 = 5, 19 mod 7 = 5 và 26 mod 7 = 5. Ba khóa khác nhau nhưng cùng địa chỉ ô: đó là va chạm, được xử lí bằng cách nối chúng thành chuỗi trong ô 5.",
      "options": [
       "Ba ô khác nhau vì ba khóa khác nhau",
       "Cùng ô 5, tạo thành một chuỗi va chạm",
       "Ô 12, ô 19 và ô 26 vì bảng có đủ ô"
      ],
      "q": "Bảng có 7 ô, hàm băm h(x) = x mod 7. Các khóa 12, 19, 26 sẽ rơi vào đâu?"
     },
     "sample": {
      "formula": "Hệ số tải α = n / m = 5 / 7 ≈ 0,71. Nếu hàm băm trải khóa đều ngẫu nhiên, độ dài chuỗi trung bình của một ô là α nên chi phí tìm trung bình là O(1 + α) — gần hằng số khi α bị giữ nhỏ. Xấu nhất, mọi khóa dồn vào một ô và tìm kiếm thoái hóa thành rà tuần tự O(n).",
      "frames": [
       {
        "caption": "Mỗi khóa sẽ được hàm băm h(x) = x mod 7 gửi thẳng tới một ô, không cần rà các ô khác.",
        "head": [
         "Ngăn",
         "Chuỗi khóa"
        ],
        "hi": [],
        "items": [
         "0: ·",
         "1: ·",
         "2: ·",
         "3: ·",
         "4: ·",
         "5: ·",
         "6: ·"
        ],
        "label": "Hình A — Bảng 7 ô trống, sẵn sàng nhận khóa",
        "rows": [
         [
          "Ngăn 0",
          "·"
         ],
         [
          "Ngăn 1",
          "·"
         ],
         [
          "Ngăn 2",
          "·"
         ],
         [
          "Ngăn 3",
          "·"
         ],
         [
          "Ngăn 4",
          "·"
         ],
         [
          "Ngăn 5",
          "·"
         ],
         [
          "Ngăn 6",
          "·"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "12 mod 7 = 5 và 19 mod 7 = 5: hai khóa cùng ô nên nối thành chuỗi 12 → 19 trong ô 5.",
        "head": [
         "Ngăn",
         "Chuỗi khóa"
        ],
        "hi": [
         5
        ],
        "items": [
         "0: ·",
         "1: ·",
         "2: ·",
         "3: ·",
         "4: ·",
         "5: 12 → 19",
         "6: ·"
        ],
        "label": "Hình B — Chèn 12 và 19: va chạm đầu tiên ở ô 5",
        "rows": [
         [
          "Ngăn 0",
          "·"
         ],
         [
          "Ngăn 1",
          "·"
         ],
         [
          "Ngăn 2",
          "·"
         ],
         [
          "Ngăn 3",
          "·"
         ],
         [
          "Ngăn 4",
          "·"
         ],
         [
          "Ngăn 5",
          "12 → 19"
         ],
         [
          "Ngăn 6",
          "·"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "8 và 15 cùng vào ô 1 (8 mod 7 = 1, 15 mod 7 = 1); 26 vào cuối chuỗi ô 5. Năm khóa nằm gọn trong 2 ô.",
        "head": [
         "Ngăn",
         "Chuỗi khóa"
        ],
        "hi": [
         1,
         5
        ],
        "items": [
         "0: ·",
         "1: 8 → 15",
         "2: ·",
         "3: ·",
         "4: ·",
         "5: 12 → 19 → 26",
         "6: ·"
        ],
        "label": "Hình C — Chèn tiếp 8, 26, 15",
        "rows": [
         [
          "Ngăn 0",
          "·"
         ],
         [
          "Ngăn 1",
          "8 → 15"
         ],
         [
          "Ngăn 2",
          "·"
         ],
         [
          "Ngăn 3",
          "·"
         ],
         [
          "Ngăn 4",
          "·"
         ],
         [
          "Ngăn 5",
          "12 → 19 → 26"
         ],
         [
          "Ngăn 6",
          "·"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "h(26) = 5 nên chỉ rà chuỗi ô 5: so sánh 12, 19 rồi 26 — 3 lần so sánh, không đụng tới 8 và 15 ở ô 1.",
        "head": [
         "Ngăn",
         "Chuỗi khóa"
        ],
        "hi": [
         5
        ],
        "items": [
         "0: ·",
         "1: 8 → 15",
         "2: ·",
         "3: ·",
         "4: ·",
         "5: 12 → 19 → 26",
         "6: ·"
        ],
        "label": "Hình Z — Tìm 26: nhảy thẳng tới ô 5, rà chuỗi 3 khóa",
        "rows": [
         [
          "Ngăn 0",
          "·"
         ],
         [
          "Ngăn 1",
          "8 → 15"
         ],
         [
          "Ngăn 2",
          "·"
         ],
         [
          "Ngăn 3",
          "·"
         ],
         [
          "Ngăn 4",
          "·"
         ],
         [
          "Ngăn 5",
          "12 → 19 → 26"
         ],
         [
          "Ngăn 6",
          "·"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "số ô m = 7; h(x) = x mod 7; khóa chèn: 12, 19, 8, 26, 15; tìm x = 26",
      "output": "0 []\n1 [8, 15]\n2 []\n3 []\n4 []\n5 [12, 19, 26]\n6 []\nTìm 26: 3 lần so sánh trong ô 5",
      "problem": "Bảng băm có 7 ô, hàm băm h(x) = x mod 7, va chạm xử lí bằng chuỗi (nối thêm vào cuối ô). Chèn lần lượt các khóa 12, 19, 8, 26, 15, rồi tìm khóa 26. Cho biết trạng thái bảng và số lần so sánh khi tìm 26.",
      "proof": "Mỗi khóa khác, với giả thiết băm đều, có xác suất 1/m rơi cùng ô với khóa đang tìm; trong n − 1 khóa còn lại, số khóa kỳ vọng nằm cùng ô là (n − 1)/m ≈ α. Cộng thêm chính khóa cần tìm, số lần so sánh kỳ vọng bị chặn bởi 1 + α, không tăng theo n miễn là m tăng cùng n để α nhỏ. Ngược lại, nếu mọi khóa đều đồng dư modulo m (như 12, 19, 26, 33, … với m = 7), tất cả vào một ô và tìm khóa cuối cần n lần so sánh: đó là trường hợp xấu nhất O(n).",
      "pseudo": "hàm bam(x): trả về x mod m\nchèn x: nối x vào cuối chuỗi của ô bam(x)\ntìm x:\n    lặp y trong chuỗi của ô bam(x):\n        nếu y = x: trả về \"tìm thấy\"\n    trả về \"không tìm thấy\"",
      "python": "bang = [[] for _ in range(7)]\nfor khoa in [12, 19, 8, 26, 15]:\n    bang[khoa % 7].append(khoa)\nfor i, chuoi in enumerate(bang):\n    print(i, chuoi)\nx = 26\ndem = 0\nfor khoa in bang[x % 7]:\n    dem += 1\n    if khoa == x:\n        break\nprint(f\"Tìm {x}: {dem} lần so sánh trong ô {x % 7}\")",
      "scratch": "khi bấm cờ xanh\nđặt [ô v] thành (((x) mod (7)) + (1))\nnói (kết hợp [Khóa ] (x) [ thuộc ô số ] (ô) [ của danh sách các ô]) trong (2) giây\n// Scratch đánh số danh sách từ 1 nên phải cộng 1;\n// mỗi ô là một danh sách riêng chứa chuỗi khóa va chạm.",
      "table": {
       "head": [
        "Bước",
        "Khóa",
        "h(khóa) = khóa mod 7",
        "Ô đích",
        "Chuỗi trong ô sau khi chèn"
       ],
       "rows": [
        [
         1,
         12,
         "12 mod 7 = 5",
         5,
         "[12]"
        ],
        [
         2,
         19,
         "19 mod 7 = 5",
         5,
         "[12, 19]"
        ],
        [
         3,
         8,
         "8 mod 7 = 1",
         1,
         "[8]"
        ],
        [
         4,
         26,
         "26 mod 7 = 5",
         5,
         "[12, 19, 26]"
        ],
        [
         5,
         15,
         "15 mod 7 = 1",
         1,
         "[8, 15]"
        ],
        [
         "Tìm",
         26,
         "26 mod 7 = 5",
         5,
         "So sánh 12, 19, 26: 3 lần"
        ]
       ]
      },
      "variant": "Chèn thêm khóa 33 (33 mod 7 = 5) và 22 (22 mod 7 = 1): chuỗi ô 5 dài thành 4, tìm 33 cần 4 lần so sánh. Nếu tăng bảng lên 14 ô với h(x) = x mod 14, các khóa 12, 19, 26, 33 rơi vào các ô 12, 5, 12, 5 — va chạm giảm hẳn."
     },
     "scenario": "Thư viện xếp sách theo mã số: thay vì rà từng kệ, thủ thư tính mã số chia lấy dư cho số kệ để đi thẳng tới đúng kệ. Nếu vài cuốn cùng rơi vào một kệ, chúng xếp thành một hàng nhỏ trong kệ đó.",
     "slug": "bang-bam",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Phép chia lấy dư, danh sách các danh sách và đếm so sánh trong chuỗi là bài Python rất hợp để luyện tư duy cấu trúc dữ liệu."
      },
      {
       "bang": "M1",
       "why": "Tính x mod 7, hệ số tải n/m và lập luận trung bình – xấu nhất là toán số học và xác suất sơ cấp."
      }
     ],
     "title": "Bảng băm"
    },
    {
     "code": "3.4",
     "exercises": [
      {
       "hint": "Mỗi khóa mới đi xuống từ gốc: nhỏ hơn rẽ trái, lớn hơn rẽ phải.",
       "level": "Dễ",
       "task": "Chèn lần lượt 10, 5, 15, 3, 7 vào cây tìm kiếm nhị phân rỗng. Vẽ cây và ghi đường đi khi tìm 7."
      },
      {
       "hint": "31 = 2^5 − 1 nên cây đầy có 5 tầng; chèn tăng dần tạo chuỗi dài 31.",
       "level": "Trung bình",
       "task": "Một cây tìm kiếm nhị phân cân bằng chứa 31 khóa. Tối đa cần bao nhiêu lần so sánh để tìm một khóa? Nếu 31 khóa được chèn theo thứ tự tăng dần thì tối đa là bao nhiêu?"
      },
      {
       "hint": "Chiều cao của cây rỗng là 0; chiều cao của nút là 1 + max(chiều cao trái, chiều cao phải).",
       "level": "Nâng cao",
       "task": "Viết hàm Python đếm số nút và tính chiều cao của cây tìm kiếm nhị phân bằng đệ quy. Kiểm tra trên cây của bài mẫu: kết quả phải là 8 nút, cao 4 tầng."
      },
      {
       "hint": "Dùng quy nạp theo bất biến trái < nút < phải; cây AVL xoay nút khi hai phía lệch chiều cao quá 1.",
       "level": "Chuyên sâu",
       "task": "Chứng minh duyệt giữa (trái – nút – phải) của cây tìm kiếm nhị phân luôn cho dãy khóa tăng dần. Sau đó giải thích vì sao cây cân bằng tự điều chỉnh (như AVL) giữ được chi phí tìm O(log n) kể cả khi chèn theo thứ tự tăng dần."
      }
     ],
     "goal": "Hiểu bất biến của cây tìm kiếm nhị phân (trái nhỏ hơn, phải lớn hơn), cách chèn và tìm theo một đường đi duy nhất, và vai trò của chiều cao cây.",
     "grades": [
      5
     ],
     "links": [
      "3.2",
      "7.4",
      "4.1",
      "3.3"
     ],
     "misconception": {
      "right": "Tốc độ phụ thuộc chiều cao cây. Chèn theo thứ tự đã sắp xếp (10, 20, 30, 40, …) tạo thành một chuỗi thẳng như danh sách, tìm kiếm thoái hóa thành O(n). Cây cân bằng mới giữ được chiều cao khoảng log2(n).",
      "wrong": "Cây tìm kiếm nhị phân luôn nhanh như tìm kiếm nhị phân trên dãy, bất kể thứ tự chèn."
     },
     "model": "bst",
     "predict": {
      "answer": 1,
      "explain": "35 < 50 nên rẽ trái tới 30; 35 > 30 nên rẽ phải tới 40; 35 < 40 nên rẽ trái tới 35. Đường đi gồm 4 nút, tức 4 lần so sánh.",
      "options": [
       "50 → 70 → 60 → 35",
       "50 → 30 → 40 → 35",
       "50 → 30 → 20 → 35"
      ],
      "q": "Chèn lần lượt 50, 30, 70, 20, 40, 60, 80, 35 vào cây tìm kiếm nhị phân rỗng. Tìm số 35 sẽ đi qua những nút nào?"
     },
     "sample": {
      "formula": "Chi phí tìm kiếm bằng số nút trên đường đi từ gốc xuống, tức tối đa bằng chiều cao h của cây: O(h). Cây cân bằng với n nút có h ≈ ⌈log2(n + 1)⌉; với n = 8, h tối thiểu là ⌈log2(9)⌉ = 4 và cây trong bài đạt đúng 4 tầng. Cây thoái hóa thành chuỗi có h = n.",
      "frames": [
       {
        "activeEdges": [],
        "caption": "Khóa đầu tiên 50 làm gốc; mọi khóa nhỏ hơn sẽ ở cây con trái, lớn hơn ở cây con phải.",
        "edges": [],
        "hi": [
         0
        ],
        "items": [
         50
        ],
        "label": "Hình A — Chèn 50 thành gốc của cây",
        "nodes": [
         {
          "id": "50",
          "label": "50",
          "w": 72,
          "x": 310,
          "y": 45
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "activeEdges": [],
        "caption": "30 < 50 nên xuống trái, 70 > 50 nên xuống phải. Mỗi lần chèn chỉ so sánh với gốc: 1 lần.",
        "edges": [
         [
          "50",
          "30"
         ],
         [
          "50",
          "70"
         ]
        ],
        "hi": [
         1,
         2
        ],
        "items": [
         50,
         30,
         70
        ],
        "label": "Hình B — Chèn 30 (trái) và 70 (phải)",
        "nodes": [
         {
          "id": "50",
          "label": "50",
          "w": 72,
          "x": 310,
          "y": 45
         },
         {
          "id": "30",
          "label": "30",
          "w": 72,
          "x": 170,
          "y": 135
         },
         {
          "id": "70",
          "label": "70",
          "w": 72,
          "x": 450,
          "y": 135
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "activeEdges": [],
        "caption": "Cây hoàn chỉnh 3 tầng với 7 nút; mỗi khóa mới so sánh 2 lần dọc đường đi xuống vị trí lá của nó.",
        "edges": [
         [
          "50",
          "30"
         ],
         [
          "50",
          "70"
         ],
         [
          "30",
          "20"
         ],
         [
          "30",
          "40"
         ],
         [
          "70",
          "60"
         ],
         [
          "70",
          "80"
         ]
        ],
        "hi": [
         3,
         4,
         5,
         6
        ],
        "items": [
         50,
         30,
         70,
         20,
         40,
         60,
         80
        ],
        "label": "Hình C — Chèn 20, 40, 60, 80 lấp tầng lá",
        "nodes": [
         {
          "id": "50",
          "label": "50",
          "w": 72,
          "x": 310,
          "y": 45
         },
         {
          "id": "30",
          "label": "30",
          "w": 72,
          "x": 170,
          "y": 135
         },
         {
          "id": "70",
          "label": "70",
          "w": 72,
          "x": 450,
          "y": 135
         },
         {
          "id": "20",
          "label": "20",
          "w": 72,
          "x": 95,
          "y": 225
         },
         {
          "id": "40",
          "label": "40",
          "w": 72,
          "x": 245,
          "y": 225
         },
         {
          "id": "60",
          "label": "60",
          "w": 72,
          "x": 375,
          "y": 225
         },
         {
          "id": "80",
          "label": "80",
          "w": 72,
          "x": 525,
          "y": 225
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "activeEdges": [
         [
          "50",
          "30"
         ],
         [
          "30",
          "40"
         ],
         [
          "40",
          "35"
         ]
        ],
        "caption": "35 là con trái của 40. Tìm 35 đi đúng đường đó: 4 nút, 4 lần so sánh, trong khi rà tuần tự 8 khóa có thể cần tới 8 lần.",
        "edges": [
         [
          "50",
          "30"
         ],
         [
          "50",
          "70"
         ],
         [
          "30",
          "20"
         ],
         [
          "30",
          "40"
         ],
         [
          "70",
          "60"
         ],
         [
          "70",
          "80"
         ],
         [
          "40",
          "35"
         ]
        ],
        "hi": [
         0,
         1,
         4,
         7
        ],
        "items": [
         50,
         30,
         70,
         20,
         40,
         60,
         80,
         35
        ],
        "label": "Hình Z — Chèn 35 rồi tìm lại: đường 50 → 30 → 40 → 35",
        "nodes": [
         {
          "id": "50",
          "label": "50",
          "w": 72,
          "x": 310,
          "y": 45
         },
         {
          "id": "30",
          "label": "30",
          "w": 72,
          "x": 170,
          "y": 135
         },
         {
          "id": "70",
          "label": "70",
          "w": 72,
          "x": 450,
          "y": 135
         },
         {
          "id": "20",
          "label": "20",
          "w": 72,
          "x": 95,
          "y": 225
         },
         {
          "id": "40",
          "label": "40",
          "w": 72,
          "x": 245,
          "y": 225
         },
         {
          "id": "60",
          "label": "60",
          "w": 72,
          "x": 375,
          "y": 225
         },
         {
          "id": "80",
          "label": "80",
          "w": 72,
          "x": 525,
          "y": 225
         },
         {
          "id": "35",
          "label": "35",
          "w": 72,
          "x": 205,
          "y": 315
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       }
      ],
      "input": "thứ tự chèn: 50, 30, 70, 20, 40, 60, 80, 35; tìm x = 35",
      "output": "Đường đi: 50 → 30 → 40 → 35\nSố lần so sánh: 4\nDuyệt giữa: 20, 30, 35, 40, 50, 60, 70, 80",
      "problem": "Chèn lần lượt các khóa 50, 30, 70, 20, 40, 60, 80, 35 vào cây tìm kiếm nhị phân rỗng (khóa nhỏ hơn rẽ trái, lớn hơn rẽ phải). Sau đó tìm khóa 35: ghi đường đi, số lần so sánh và dãy duyệt giữa (trái – nút – phải).",
      "proof": "Bất biến: mọi khóa ở cây con trái nhỏ hơn nút, mọi khóa ở cây con phải lớn hơn nút. Khi tìm x tại một nút, nếu x nhỏ hơn nút thì x không thể nằm ở cây con phải (mọi khóa ở đó đều lớn hơn nút, càng lớn hơn x), nên loại được cả cây con phải chỉ bằng một lần so sánh; tương tự cho phía còn lại. Vậy số lần so sánh bằng độ dài đường đi. Một cây nhị phân cao h tầng chứa tối đa 1 + 2 + 4 + … + 2^(h−1) = 2^h − 1 nút, nên chứa n nút cần 2^h − 1 ≥ n, tức h ≥ log2(n + 1).",
      "pseudo": "chèn x vào cây:\n    nếu cây rỗng: x thành gốc\n    không thì đi xuống: x nhỏ hơn nút thì rẽ trái,\n        lớn hơn thì rẽ phải, tới chỗ trống thì gắn x\ntìm x:\n    bắt đầu ở gốc\n    lặp khi nút hiện tại tồn tại:\n        nếu x = nút: trả về \"tìm thấy\"\n        nếu x < nút: đi sang con trái\n        không thì: đi sang con phải\n    trả về \"không tìm thấy\"",
      "python": "class Nut:\n    def __init__(self, khoa):\n        self.khoa = khoa\n        self.trai = None\n        self.phai = None\n\ndef chen(goc, x):\n    if goc is None:\n        return Nut(x)\n    nut = goc\n    while True:\n        if x < nut.khoa:\n            if nut.trai is None:\n                nut.trai = Nut(x)\n                return goc\n            nut = nut.trai\n        else:\n            if nut.phai is None:\n                nut.phai = Nut(x)\n                return goc\n            nut = nut.phai\n\ndef duyet_giua(nut, ket_qua):\n    if nut is not None:\n        duyet_giua(nut.trai, ket_qua)\n        ket_qua.append(nut.khoa)\n        duyet_giua(nut.phai, ket_qua)\n\ngoc = None\nfor khoa in [50, 30, 70, 20, 40, 60, 80, 35]:\n    goc = chen(goc, khoa)\n\nx = 35\nduong_di = []\nnut = goc\nwhile nut is not None:\n    duong_di.append(nut.khoa)\n    if x == nut.khoa:\n        break\n    nut = nut.trai if x < nut.khoa else nut.phai\n\nket_qua = []\nduyet_giua(goc, ket_qua)\nprint(\"Đường đi:\", \" → \".join(map(str, duong_di)))\nprint(\"Số lần so sánh:\", len(duong_di))\nprint(\"Duyệt giữa:\", \", \".join(map(str, ket_qua)))",
      "scratch": "// Scratch không có sẵn cấu trúc cây; mô phỏng bằng 3 danh sách song song:\n// khóa[i], trái[i], phải[i] lưu chỉ số nút con (0 nghĩa là trống)\nkhi bấm cờ xanh\nđặt [nút v] thành (1)  // nút gốc\nlặp lại cho đến khi <(nút) = (0)>\n    nếu <(x) = (mục (nút) của [khóa v])> thì\n        nói [Tìm thấy!] trong (2) giây\n        dừng [tất cả v]\n    nếu <(x) < (mục (nút) của [khóa v])> thì\n        đặt [nút v] thành (mục (nút) của [trái v])\n    không thì\n        đặt [nút v] thành (mục (nút) của [phải v])",
      "table": {
       "head": [
        "Bước",
        "Khóa chèn",
        "Đường đi khi chèn",
        "Số lần so sánh",
        "Vị trí mới"
       ],
       "rows": [
        [
         1,
         50,
         "(cây rỗng)",
         0,
         "Gốc"
        ],
        [
         2,
         30,
         "50",
         1,
         "Con trái của 50"
        ],
        [
         3,
         70,
         "50",
         1,
         "Con phải của 50"
        ],
        [
         4,
         20,
         "50 → 30",
         2,
         "Con trái của 30"
        ],
        [
         5,
         40,
         "50 → 30",
         2,
         "Con phải của 30"
        ],
        [
         6,
         60,
         "50 → 70",
         2,
         "Con trái của 70"
        ],
        [
         7,
         80,
         "50 → 70",
         2,
         "Con phải của 70"
        ],
        [
         8,
         35,
         "50 → 30 → 40",
         3,
         "Con trái của 40"
        ],
        [
         "Tìm",
         35,
         "50 → 30 → 40 → 35",
         4,
         "Tìm thấy"
        ]
       ]
      },
      "variant": "Chèn cùng 8 khóa theo thứ tự tăng dần 20, 30, 35, 40, 50, 60, 70, 80: cây thành một chuỗi nghiêng phải cao 8 tầng, tìm 80 cần 8 lần so sánh. So sánh với cây cân bằng ở bài mẫu để thấy thứ tự chèn quyết định chiều cao."
     },
     "scenario": "Mỗi học sinh đứng ở một nút: bạn nhỏ hơn đứng về phía trái, bạn lớn hơn về phía phải. Muốn tìm một bạn, em chỉ cần đi xuống theo đúng một lối, mỗi bước loại được cả một nhánh.",
     "slug": "cay-tim-kiem",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Cài đặt chèn – tìm – duyệt giữa bằng Python luyện đệ quy, vòng lặp và tư duy cấu trúc dữ liệu."
      },
      {
       "bang": "M1",
       "why": "Bất biến trái < nút < phải và lập luận chiều cao tối thiểu ⌈log2(n + 1)⌉ là chứng minh toán – logic rõ ràng."
      }
     ],
     "title": "Cây tìm kiếm"
    },
    {
     "code": "3.5",
     "exercises": [
      {
       "hint": "Vị trí bắt đầu 0 lệch ngay; mẫu khớp tại vị trí bắt đầu 1.",
       "level": "Dễ",
       "task": "Tìm mẫu «CAT» trong văn bản «SCATTER» bằng thuật toán ngây thơ. Ghi từng vị trí bắt đầu đã thử và tổng số lần so sánh kí tự."
      },
      {
       "hint": "Dùng (n − m + 1) × m = 991 × 10; nghĩ tới văn bản toàn chữ A và mẫu gần toàn chữ A.",
       "level": "Trung bình",
       "task": "Văn bản dài 1.000 kí tự, mẫu dài 10 kí tự. Thuật toán ngây thơ tốn tối đa bao nhiêu lần so sánh kí tự? Khi nào con số tối đa này thực sự xảy ra?"
      },
      {
       "hint": "Không dừng khi tìm thấy; sau mỗi vị trí bắt đầu, luôn trượt sang phải đúng 1 ô.",
       "level": "Nâng cao",
       "task": "Viết chương trình Python tìm mọi vị trí xuất hiện của mẫu P trong T, kể cả các lần xuất hiện chồng lấp nhau (ví dụ P = «ANA» trong T = «BANANA» xuất hiện tại vị trí 1 và 3 tính từ 0)."
      },
      {
       "hint": "Tiền tố «AB» của phần đã khớp «ABAB» cũng là hậu tố của nó, nên mẫu chỉ cần trượt 2 ô thay vì quay lui.",
       "level": "Chuyên sâu",
       "task": "Giải thích ý tưởng của thuật toán KMP: vì sao khi lệch ở kí tự thứ j của mẫu, ta không cần quay lại đầu mẫu mà có thể trượt mẫu đi một đoạn tính trước được? Minh họa với mẫu «ABABC» khi đã khớp «ABAB» rồi lệch."
      }
     ],
     "goal": "Hiểu thuật toán tìm mẫu ngây thơ (trượt cửa sổ, so sánh từng kí tự), đếm đúng số lần so sánh kí tự và nhận ra điểm lãng phí khi phải quay lui.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.1",
      "3.6",
      "1.3",
      "8.5"
     ],
     "misconception": {
      "right": "Thuật toán ngây thơ có thể tốn tới (n − m + 1) × m lần so sánh vì mỗi vị trí trượt có thể khớp gần hết mẫu rồi mới lệch, và phần đã khớp bị kiểm tra lại từ đầu ở vị trí tiếp theo.",
      "wrong": "Tìm mẫu trong văn bản dài n, mẫu dài m luôn tốn đúng n lần so sánh kí tự."
     },
     "model": "textSearch",
     "predict": {
      "answer": 1,
      "explain": "Ở vị trí 0: A, B, A, B khớp, kí tự thứ 5 lệch (A ≠ C) — 5 lần. Ở vị trí 1: B ≠ A ngay — 1 lần. Ở vị trí 2: cả 5 kí tự khớp — 5 lần. Tổng 5 + 1 + 5 = 11 lần so sánh.",
      "options": [
       "5 lần, vì mẫu dài 5 kí tự",
       "11 lần, vì hai vị trí đầu thất bại sau 5 và 1 lần so sánh",
       "15 lần, vì phải thử mọi vị trí với đủ 5 kí tự"
      ],
      "q": "Tìm mẫu P = «ABABC» trong văn bản T = «ABABABC» bằng cách trượt cửa sổ từng ô và so sánh từ đầu mẫu. Tổng số lần so sánh kí tự tới khi tìm thấy là bao nhiêu?"
     },
     "sample": {
      "formula": "Số vị trí bắt đầu có thể thử là n − m + 1, mỗi vị trí so sánh tối đa m kí tự, nên chi phí xấu nhất là (n − m + 1) × m lần so sánh. Với n = 7, m = 5: tối đa 3 × 5 = 15 lần; bài mẫu dùng 11 lần.",
      "frames": [
       {
        "caption": "Cửa sổ phủ 5 kí tự đầu «ABABA» để so với mẫu «ABABC»: bốn kí tự đầu khớp nhau.",
        "hi": [
         0,
         1,
         2,
         3,
         4
        ],
        "items": [
         "A",
         "B",
         "A",
         "B",
         "A",
         "B",
         "C"
        ],
        "label": "Hình A — Đặt mẫu tại vị trí bắt đầu 0",
        "note": "Mẫu trượt dưới chuỗi; ô vàng là cửa sổ đang so sánh.",
        "offset": 0,
        "pattern": "ABABC",
        "patternHi": [
         0,
         1,
         2,
         3,
         4
        ],
        "patternLabel": "Mẫu",
        "text": "ABABABC",
        "textHi": [
         0,
         1,
         2,
         3,
         4
        ],
        "textLabel": "Chuỗi",
        "type": "textalign"
       },
       {
        "caption": "Kí tự thứ 5 của văn bản là A nhưng mẫu cần C: thất bại sau 5 lần so sánh, trượt mẫu sang phải 1 ô.",
        "hi": [
         4
        ],
        "items": [
         "A",
         "B",
         "A",
         "B",
         "A",
         "B",
         "C"
        ],
        "label": "Hình B — Lệch ở kí tự thứ 5 sau 5 lần so sánh",
        "note": "Mẫu trượt dưới chuỗi; ô vàng là cửa sổ đang so sánh.",
        "offset": 0,
        "pattern": "ABABC",
        "patternHi": [
         0,
         1,
         2,
         3,
         4
        ],
        "patternLabel": "Mẫu",
        "text": "ABABABC",
        "textHi": [
         0,
         1,
         2,
         3,
         4
        ],
        "textLabel": "Chuỗi",
        "type": "textalign"
       },
       {
        "caption": "B ≠ A nên chỉ tốn 1 lần so sánh (tổng đã 6). Trượt tiếp sang vị trí bắt đầu 2.",
        "hi": [
         1
        ],
        "items": [
         "A",
         "B",
         "A",
         "B",
         "A",
         "B",
         "C"
        ],
        "label": "Hình C — Vị trí bắt đầu 1 lệch ngay kí tự đầu",
        "note": "Mẫu trượt dưới chuỗi; ô vàng là cửa sổ đang so sánh.",
        "offset": 1,
        "pattern": "ABABC",
        "patternHi": [
         0,
         1,
         2,
         3,
         4
        ],
        "patternLabel": "Mẫu",
        "text": "ABABABC",
        "textHi": [
         1,
         2,
         3,
         4,
         5
        ],
        "textLabel": "Chuỗi",
        "type": "textalign"
       },
       {
        "caption": "«ABABC» khớp đủ 5 kí tự: thêm 5 lần so sánh, tổng cộng 11 lần. Mẫu bắt đầu ở kí tự thứ 3 của văn bản.",
        "hi": [
         2,
         3,
         4,
         5,
         6
        ],
        "items": [
         "A",
         "B",
         "A",
         "B",
         "A",
         "B",
         "C"
        ],
        "label": "Hình Z — Khớp toàn bộ mẫu tại vị trí bắt đầu 2",
        "note": "Mẫu trượt dưới chuỗi; ô vàng là cửa sổ đang so sánh.",
        "offset": 2,
        "pattern": "ABABC",
        "patternHi": [
         0,
         1,
         2,
         3,
         4
        ],
        "patternLabel": "Mẫu",
        "text": "ABABABC",
        "textHi": [
         2,
         3,
         4,
         5,
         6
        ],
        "textLabel": "Chuỗi",
        "type": "textalign"
       }
      ],
      "input": "T = \"ABABABC\"; P = \"ABABC\"",
      "output": "Vị trí bắt đầu (đếm từ 1): 3\nSố lần so sánh kí tự: 11",
      "problem": "Cho văn bản T = «ABABABC» (n = 7) và mẫu P = «ABABC» (m = 5). Tìm lần xuất hiện đầu tiên của P trong T bằng thuật toán ngây thơ: đặt mẫu tại từng vị trí bắt đầu, so sánh kí tự từ trái sang phải, lệch thì trượt sang phải 1 ô. Đếm tổng số lần so sánh kí tự.",
      "proof": "Mẫu dài m đặt trong văn bản dài n chỉ có thể bắt đầu tại các vị trí 0, 1, …, n − m, tổng cộng n − m + 1 vị trí. Tại mỗi vị trí, thuật toán so sánh tối đa m kí tự trước khi hoặc khớp toàn bộ hoặc gặp chỗ lệch. Nhân hai con số được chặn trên (n − m + 1) × m. Chặn này đạt được thật: với T = «AAAAAB» và P = «AAAB», hai vị trí đầu mỗi vị trí tốn 4 lần so sánh rồi mới lệch, vị trí cuối khớp sau 4 lần, tổng 12 = (6 − 4 + 1) × 4 lần.",
      "pseudo": "lặp i từ 0 đến n − m:\n    đặt khop ← đúng\n    lặp j từ 0 đến m − 1:\n        nếu T[i + j] ≠ P[j]:\n            khop ← sai; thoát vòng trong\n    nếu khop: trả về vị trí i\ntrả về \"không tìm thấy\"",
      "python": "T = \"ABABABC\"\nP = \"ABABC\"\ndem = 0\nvi_tri = -1\nfor i in range(len(T) - len(P) + 1):\n    khop = True\n    for j in range(len(P)):\n        dem += 1\n        if T[i + j] != P[j]:\n            khop = False\n            break\n    if khop:\n        vi_tri = i\n        break\nprint(f\"Vị trí bắt đầu (đếm từ 1): {vi_tri + 1}\")\nprint(f\"Số lần so sánh kí tự: {dem}\")",
      "scratch": "khi bấm cờ xanh\nđặt [i v] thành (1)\nlặp lại cho đến khi <(i) > ((độ dài của (T)) - (độ dài của (P)) + (1))>\n    đặt [j v] thành (1)\n    đặt [khop v] thành [đúng]\n    lặp lại cho đến khi <(j) > (độ dài của (P))> hoặc <(khop) = [sai]>\n        nếu <(kí tự thứ ((i) + (j) - (1)) của (T)) ≠ (kí tự thứ (j) của (P))> thì\n            đặt [khop v] thành [sai]\n        thay đổi [j v] một lượng (1)\n    nếu <(khop) = [đúng]> thì\n        nói (kết hợp [Mẫu bắt đầu ở kí tự ] (i)) trong (2) giây\n        dừng [tất cả v]\n    thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Vị trí bắt đầu (từ 0)",
        "Đoạn văn bản dưới cửa sổ",
        "So sánh từng kí tự",
        "Số lần so sánh",
        "Cộng dồn"
       ],
       "rows": [
        [
         0,
         "ABABA",
         "A=A, B=B, A=A, B=B, A≠C",
         5,
         5
        ],
        [
         1,
         "BABAB",
         "B≠A",
         1,
         6
        ],
        [
         2,
         "ABABC",
         "A=A, B=B, A=A, B=B, C=C",
         5,
         11
        ]
       ]
      },
      "variant": "Tìm P = «AAAB» trong T = «AAAAAB»: cả ba vị trí bắt đầu đều tốn 4 lần so sánh, tổng 12 lần — đúng chặn xấu nhất. Thuật toán KMP tránh quay lui bằng cách nhớ phần mẫu đã khớp, đưa chi phí xuống O(n + m); đó là hướng mở rộng tự nhiên của nút này."
     },
     "scenario": "Em tìm cụm chữ «ABABC» trong một dòng kí tự dài. Cách tự nhiên nhất là đặt mẫu lên từng vị trí của dòng, so sánh từng kí tự, lệch ở đâu thì trượt mẫu sang phải một ô và thử lại.",
     "slug": "tim-trong-van-ban",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp lồng nhau trên chuỗi, đếm so sánh kí tự và xử lí chỉ số là bài Python điển hình về chuỗi."
      },
      {
       "bang": "M1",
       "why": "Chặn trên (n − m + 1) × m và ví dụ xấu nhất là lập luận đếm tổ hợp, đúng chất toán – logic."
      },
      {
       "bang": "D1",
       "why": "Khối «kí tự thứ … của chuỗi» trong Scratch cho phép so sánh từng kí tự và dựng trò chơi tìm từ."
      }
     ],
     "title": "Tìm trong văn bản"
    },
    {
     "code": "3.6",
     "exercises": [
      {
       "hint": "Quét: 35; chỉ mục: 1 lần tra cộng 9 tên kết quả.",
       "level": "Dễ",
       "task": "Một lớp có 35 học sinh, sổ điểm ghi theo từng em. Cô giáo lập chỉ mục theo tổ: mỗi tổ trỏ tới danh sách học sinh của tổ. Tổ 2 có 9 em. Lấy danh sách tổ 2 bằng quét toàn bộ tốn bao nhiêu thao tác kiểm tra, bằng tra chỉ mục tốn bao nhiêu?"
      },
      {
       "hint": "Giải 5000 + q × 121 < q × 5000 để tìm q nguyên nhỏ nhất.",
       "level": "Trung bình",
       "task": "Kho ảnh có 5.000 tấm, 120 tấm chụp biển. Lập chỉ mục theo địa điểm tốn một lần đọc 5.000 tấm; mỗi lần tra «biển» tốn 1 + 120 thao tác. Sau bao nhiêu lần tra thì chỉ mục bắt đầu rẻ hơn quét toàn bộ?"
      },
      {
       "hint": "Dùng dict.setdefault(chu_de, []).append(ma) khi dựng chỉ mục.",
       "level": "Nâng cao",
       "task": "Cho danh sách tài liệu dạng (mã, chủ đề) trong Python, hãy dựng chỉ mục ngược bằng từ điển rồi viết hàm tra cứu trả về danh sách mã theo chủ đề. Đo số thao tác của tra chỉ mục so với quét toàn bộ trên dữ liệu tự tạo 1.000 tài liệu."
      },
      {
       "hint": "Cộng thêm chi phí cập nhật chỉ mục vào vế chi phí của chỉ mục rồi xét lại bất đẳng thức hòa vốn.",
       "level": "Chuyên sâu",
       "task": "Chỉ mục phải cập nhật mỗi khi thêm hoặc xóa tài liệu, và tốn bộ nhớ lưu trữ. Phân tích đánh đổi: với một kho dữ liệu thay đổi liên tục nhưng ít được tra cứu, vì sao quét toàn bộ đôi khi vẫn là lựa chọn đúng? Liên hệ với nguyên lí đánh đổi thời gian – bộ nhớ."
      }
     ],
     "goal": "Hiểu chỉ mục ngược (từ khóa → danh sách tài liệu) đổi chi phí trả trước lấy tốc độ tra cứu, và tính đúng điểm hòa vốn giữa quét toàn bộ và tra chỉ mục.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.3",
      "3.5",
      "6.6",
      "8.5"
     ],
     "misconception": {
      "right": "Lập chỉ mục tốn chi phí trả trước (ở đây đọc 10.000 cuốn để ghi sổ) và tốn bộ nhớ lưu trữ. Nếu chỉ tra một lần duy nhất, tổng chi phí còn cao hơn quét thẳng; chỉ mục chỉ thắng khi tra cứu lặp lại nhiều lần.",
      "wrong": "Chỉ mục luôn nhanh hơn trong mọi tình huống, kể cả chỉ tra cứu đúng một lần."
     },
     "model": "indexLookup",
     "predict": {
      "answer": 1,
      "explain": "Quét toàn bộ phải kiểm tra cả 10.000 cuốn. Tra chỉ mục chỉ cần 1 lần mở đúng mục «Robot» rồi đọc 37 mã sách trong danh sách: 38 thao tác đọc, ít hơn khoảng 263 lần.",
      "options": [
       "10.000 mục, bằng quét toàn bộ",
       "38 mục: 1 lần tra sổ chỉ mục cộng 37 mã sách kết quả",
       "37.000 mục, vì phải đọc chỉ mục của mọi cuốn sách"
      ],
      "q": "Thư viện có 10.000 cuốn sách, trong đó 37 cuốn về chủ đề Robot. Đã có sẵn chỉ mục ngược. Để lấy danh sách sách Robot, cách tra chỉ mục cần đọc khoảng bao nhiêu mục, so với quét toàn bộ?"
     },
     "sample": {
      "formula": "Quét toàn bộ: mỗi lần tra tốn n thao tác, q lần tra tốn q × n. Chỉ mục: lập sổ tốn n một lần, mỗi lần tra tốn 1 + k (k là số kết quả), tổng q lần là n + q × (1 + k). Chỉ mục có lợi khi n + q(1 + k) < q·n, tức q > n / (n − 1 − k). Với n = 10.000, k = 37: q > 10000 / 9962 ≈ 1,004, nên từ lần tra thứ 2 chỉ mục đã thắng.",
      "frames": [
       {
        "caption": "Không có chỉ mục, mỗi lần tìm sách Robot phải mở kiểm tra cả 10.000 cuốn, kể cả 9.963 cuốn không liên quan.",
        "hi": [
         0,
         1,
         2,
         4
        ],
        "items": [
         "S0001",
         "S0002",
         "S0003",
         "…",
         "S10000"
        ],
        "label": "Hình A — Quét toàn bộ: kiểm tra từng cuốn trong 10.000 cuốn",
        "labels": [
         "đầu",
         "",
         "",
         "",
         "cuối"
        ],
        "type": "array"
       },
       {
        "caption": "Đọc 10.000 cuốn một lần duy nhất để ghi sổ: mỗi chủ đề trỏ tới danh sách mã sách thuộc chủ đề đó.",
        "head": [
         "Chủ đề",
         "Chỉ mục trỏ tới"
        ],
        "hi": [
         0
        ],
        "items": [
         "Robot → 37 mã sách",
         "Toán → danh sách mã",
         "Truyện → danh sách mã",
         "Khoa học → danh sách mã"
        ],
        "label": "Hình B — Lập chỉ mục ngược một lần: chủ đề → danh sách mã sách",
        "rows": [
         [
          "Robot",
          "37 mã sách"
         ],
         [
          "Toán",
          "danh sách mã"
         ],
         [
          "Truyện",
          "danh sách mã"
         ],
         [
          "Khoa học",
          "danh sách mã"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Mỗi lần tra chỉ tốn 1 lần mở sổ cộng 37 mã sách kết quả: 38 thao tác đọc thay vì 10.000.",
        "head": [
         "Bước tra",
         "Kết quả"
        ],
        "hi": [
         0
        ],
        "items": [
         "Tra mục Robot (1)",
         "Mã sách 1",
         "Mã sách 2",
         "…",
         "Mã sách 37"
        ],
        "label": "Hình C — Tra «Robot»: mở đúng một mục, đọc 37 mã sách",
        "rows": [
         [
          "Mở mục Robot",
          "1 lần tra chỉ mục"
         ],
         [
          "Đọc mã sách",
          "37 mã"
         ],
         [
          "Không quét",
          "9.963 cuốn còn lại"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Lần tra đầu tiên chỉ mục còn đắt hơn vì phải trả chi phí lập sổ; từ lần tra thứ 2 trở đi chỉ mục thắng, và càng tra nhiều càng thắng đậm.",
        "head": [
         "Số lần tra",
         "Quét toàn bộ",
         "Có chỉ mục"
        ],
        "hi": [
         1,
         2
        ],
        "items": [
         "1 lần tra: 10038 > 10000",
         "2 lần tra: 10076 < 20000",
         "10 lần tra: 10380 << 100000"
        ],
        "label": "Hình Z — Hòa vốn từ lần tra thứ 2, thắng lớn khi tra nhiều lần",
        "rows": [
         [
          1,
          10000,
          10038
         ],
         [
          2,
          20000,
          10076
         ],
         [
          10,
          100000,
          10380
         ]
        ],
        "type": "table"
       }
      ],
      "input": "tổng số sách n = 10.000; số sách Robot = 37; mỗi sách một chủ đề chính",
      "output": "Quét toàn bộ mỗi lần tra: 10000\nTra chỉ mục mỗi lần: 38\nNhanh hơn khoảng 263,2 lần\n1 lần tra: quét = 10000, chỉ mục = 10038\n2 lần tra: quét = 20000, chỉ mục = 10076\n10 lần tra: quét = 100000, chỉ mục = 10380",
      "problem": "Thư viện có 10.000 cuốn sách, mỗi cuốn thuộc đúng một chủ đề chính. Có 37 cuốn thuộc chủ đề Robot. So sánh hai cách lấy danh sách sách Robot: (1) quét toàn bộ 10.000 cuốn mỗi lần tra; (2) lập chỉ mục ngược một lần (đọc 10.000 cuốn ghi vào sổ), mỗi lần tra đọc 1 mục chỉ mục cộng danh sách kết quả. Tính chi phí cho 1, 2 và 10 lần tra cứu, và cho biết từ lần tra thứ mấy chỉ mục bắt đầu có lợi.",
      "proof": "Bất đẳng thức n + q(1 + k) < q·n tương đương n < q(n − 1 − k), chia hai vế cho (n − 1 − k) dương được q > n / (n − 1 − k). Thay số: 10000 / 9962 ≈ 1,004. Vì q nguyên nên q ≥ 2 là đủ: kiểm tra trực tiếp, 2 lần tra quét tốn 20.000 còn chỉ mục tốn 10.000 + 2 × 38 = 10.076. Mỗi lần tra thêm, quét tốn thêm 10.000 trong khi chỉ mục chỉ tốn thêm 38, nên khoảng cách chỉ nới rộng thêm — chỉ mục không bao giờ thua lại sau điểm hòa vốn. (Mô hình giả thiết mỗi sách một chủ đề chính; sách nhiều chủ đề làm sổ chỉ mục to hơn nhưng nguyên lí hòa vốn không đổi.)",
      "pseudo": "lập chỉ mục:\n    với mỗi tài liệu d:\n        thêm mã của d vào danh sách của chỉ_mục[chủ_đề(d)]\ntra cứu từ khóa w:\n    trả về chỉ_mục[w]   // không quét các tài liệu khác",
      "python": "n = 10000\nket_qua = 37\nquet = n\ntra = 1 + ket_qua\nprint(f\"Quét toàn bộ mỗi lần tra: {quet}\")\nprint(f\"Tra chỉ mục mỗi lần: {tra}\")\nti_le = f\"{quet / tra:.1f}\".replace(\".\", \",\")\nprint(f\"Nhanh hơn khoảng {ti_le} lần\")\nfor q in [1, 2, 10]:\n    print(f\"{q} lần tra: quét = {q * quet}, chỉ mục = {n + q * tra}\")",
      "scratch": "// Mô phỏng chỉ mục bằng hai danh sách song song:\n// [từ khóa v] và [danh sách mã v] cùng vị trí\nkhi bấm cờ xanh\nđặt [vị trí v] thành (vị trí của [Robot] trong [từ khóa v])\nnói (mục (vị trí) của [danh sách mã v]) trong (3) giây\n// Tra một lần là ra ngay danh sách, không rà từng cuốn sách.",
      "table": {
       "head": [
        "Số lần tra q",
        "Quét toàn bộ: q × 10000",
        "Chỉ mục: 10000 + q × 38",
        "Cách rẻ hơn"
       ],
       "rows": [
        [
         1,
         10000,
         10038,
         "Quét toàn bộ (sát nút)"
        ],
        [
         2,
         20000,
         10076,
         "Chỉ mục"
        ],
        [
         10,
         100000,
         10380,
         "Chỉ mục (ít hơn khoảng 9,6 lần)"
        ],
        [
         100,
         1000000,
         13800,
         "Chỉ mục (ít hơn khoảng 72 lần)"
        ]
       ]
      },
      "variant": "Nếu chủ đề Robot chỉ có 3 cuốn trong 10.000 cuốn, mỗi lần tra chỉ mục tốn 4 thao tác và hòa vốn vẫn từ lần tra thứ 2. Ngược lại, nếu một chủ đề chứa tới 9.000 cuốn, tra chỉ mục tốn 9.001 thao tác mỗi lần — gần bằng quét toàn bộ, chỉ mục gần như vô ích cho chủ đề đó."
     },
     "scenario": "Thư viện trường có 10.000 cuốn sách. Mỗi lần tìm sách về «Robot», quét từng cuốn thì quá chậm. Thủ thư lập sẵn một cuốn sổ chỉ mục: tra chữ «Robot» là thấy ngay danh sách mã sách, như mục lục cuối sách giáo khoa.",
     "slug": "chi-muc-tim-kiem",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Dựng chỉ mục ngược bằng từ điển Python (từ khóa → danh sách) và so sánh chi phí là bài lập trình dữ liệu rất thực tế."
      },
      {
       "bang": "M1",
       "why": "Lập phương trình hòa vốn giữa hai chiến lược và giải tìm số lần tra cứu tối thiểu là toán ứng dụng rõ ràng."
      }
     ],
     "title": "Chỉ mục"
    },
    {
     "code": "3.7",
     "exercises": [
      {
       "hint": "2 + 14 = 16 < 18 loại 2; 4 + 14 = 18 đúng đích. Chỉ cần 2 lần xét.",
       "level": "Dễ",
       "task": "Lần theo hai con trỏ bằng tay trên dãy đã xếp 2, 4, 7, 9, 11, 14 với đích 18. Ghi từng cặp xét, tổng và đầu bị loại."
      },
      {
       "hint": "Thêm nhánh sau vòng lặp khi hai con trỏ gặp nhau mà chưa tìm thấy. Lần theo tay: 1 + 21 = 22 loại 21; 1 + 17 = 18 loại 1; 4 + 17 = 21 loại 17; 4 + 13 = 17 loại 4; 6 + 13 = 19 loại 6; 9 + 13 = 22 loại 13; 9 + 10 = 19 loại 9. Hai con trỏ gặp nhau tại thẻ 10 sau 7 lần xét, kết luận không có cặp nào có tổng 20.",
       "level": "Trung bình",
       "task": "Sửa chương trình bài mẫu để tìm cặp có tổng 20 trong dãy đã xếp [1, 4, 6, 9, 10, 13, 17, 21], in cặp và số lần xét. Nếu không có cặp, in «Không có cặp nào»."
      },
      {
       "hint": "Đầu trái cộng phần tử lớn nhất còn lại vẫn nhỏ hơn đích, mọi phần tử khác đều nhỏ hơn hoặc bằng phần tử lớn nhất đó. Ví dụ chưa xếp: dãy 8, 1, 7 với đích 15, hai đầu 8 + 7 = 15 đúng ngay; hãy tự dựng dãy mà đầu trái bị loại oan, chẳng hạn 6, 9, 2 với đích 15: hai đầu 6 + 2 = 8 < 15 loại 6, nhưng 6 + 9 = 15 là cặp đúng bị bỏ mất.",
       "level": "Nâng cao",
       "task": "Chứng minh rằng nếu tổng hai đầu nhỏ hơn đích thì đầu trái không thể thuộc bất kì cặp đúng nào trong đoạn còn lại. Vì sao lập luận này hỏng nếu dãy chưa sắp xếp? Cho một ví dụ cụ thể."
      },
      {
       "hint": "Khi tìm thấy cặp, đếm số phần tử bằng nhau liên tiếp ở đầu trái và đầu phải rồi nhân hai số đếm. Đáp án: 2 + 6 có 1 × 2 = 2 cặp, 3 + 5 có 3 × 1 = 3 cặp, tổng 5 cặp.",
       "level": "Chuyên sâu",
       "task": "Đếm tất cả các cặp có tổng bằng đích trong dãy đã xếp có phần tử trùng nhau, chẳng hạn [2, 3, 3, 3, 5, 6, 6] với đích 8, mà không thử mọi cặp. Xử lí các giá trị trùng nhau ở hai đầu như thế nào?"
      }
     ],
     "goal": "Tìm hai phần tử có tổng bằng đích trong dãy đã sắp xếp tăng dần bằng hai con trỏ tiến từ hai đầu vào giữa, mỗi bước loại chắc chắn một đầu, và chứng minh vì sao việc loại đó an toàn.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.2",
      "3.1",
      "2.5",
      "1.2"
     ],
     "misconception": {
      "right": "Cách loại một đầu chỉ đúng khi dãy đã sắp xếp tăng dần: tổng quá lớn thì đầu phải quá lớn với mọi thẻ còn lại, tổng quá nhỏ thì đầu trái quá nhỏ với mọi thẻ còn lại. Mỗi bước chỉ một con trỏ di chuyển, con trỏ còn lại đứng yên chờ xét cặp mới.",
      "wrong": "Hai con trỏ dùng được trên mọi dãy, không cần sắp xếp trước, và mỗi bước cả hai con trỏ cùng tiến vào giữa."
     },
     "model": "twoPointers",
     "predict": {
      "answer": 0,
      "explain": "Thẻ 30 cộng với thẻ nhỏ nhất là 3 đã vượt đích 31, nên 30 cộng với bất kì thẻ nào khác cũng vượt đích. Thẻ 30 không thể thuộc cặp đúng và bị loại chắc chắn; thẻ 3 vẫn có thể ghép với thẻ nhỏ hơn 30.",
      "options": [
       "Bỏ thẻ 30, lùi con trỏ phải về thẻ 24",
       "Bỏ thẻ 3, tiến con trỏ trái lên thẻ 5",
       "Bỏ cả hai thẻ 3 và 30"
      ],
      "q": "Dãy đã xếp tăng dần là 3, 5, 8, 12, 15, 19, 24, 30 và đích là 31. Cặp hai đầu 3 + 30 = 33 lớn hơn đích. Bước tiếp theo nên làm gì?"
     },
     "sample": {
      "formula": "Mỗi lần xét loại đúng một đầu hoặc tìm thấy cặp, nên với n = 8 thẻ cần tối đa n − 1 = 7 lần xét; bài mẫu tìm thấy ở lần thứ 6. Thử mọi cặp cần 8 × 7 / 2 = 28 lần xét. Tổng quát: hai con trỏ tốn tối đa n − 1 lần xét trên dãy đã sắp xếp, thử mọi cặp tốn n(n − 1) / 2 lần.",
      "frames": [
       {
        "caption": "Cặp đầu tiên 3 + 30 = 33, lớn hơn đích 31. Thẻ 30 quá lớn với mọi thẻ còn lại nên bị loại.",
        "done": [],
        "hi": [
         0,
         7
        ],
        "items": [
         3,
         5,
         8,
         12,
         15,
         19,
         24,
         30
        ],
        "label": "Hình A — Hai con trỏ ở hai đầu",
        "pointers": {
         "phải": 7,
         "trái": 0
        },
        "type": "array"
       },
       {
        "caption": "Cặp mới 3 + 24 = 27, nhỏ hơn đích 31. Thẻ 3 quá nhỏ với mọi thẻ còn lại nên bị loại, con trỏ trái tiến lên.",
        "done": [],
        "hi": [
         0,
         6
        ],
        "items": [
         3,
         5,
         8,
         12,
         15,
         19,
         24,
         30
        ],
        "label": "Hình B — Lùi con trỏ phải",
        "pointers": {
         "phải": 6,
         "trái": 0
        },
        "type": "array"
       },
       {
        "caption": "Sau khi loại thêm thẻ 5 (5 + 24 = 29 < 31), cặp 8 + 24 = 32 > 31 nên thẻ 24 bị loại. Tiếp theo 8 + 19 = 27 < 31 nên thẻ 8 bị loại.",
        "done": [],
        "hi": [
         2,
         6
        ],
        "items": [
         3,
         5,
         8,
         12,
         15,
         19,
         24,
         30
        ],
        "label": "Hình C — Hai con trỏ tiến gần nhau",
        "pointers": {
         "phải": 6,
         "trái": 2
        },
        "type": "array"
       },
       {
        "caption": "Lần xét thứ sáu: 12 + 19 = 31, đúng đích. Chỉ 6 lần xét thay vì thử cả 28 cặp.",
        "done": [
         3,
         5
        ],
        "hi": [
         3,
         5
        ],
        "items": [
         3,
         5,
         8,
         12,
         15,
         19,
         24,
         30
        ],
        "label": "Hình Z — Cặp đúng đích",
        "pointers": {
         "phải": 5,
         "trái": 3
        },
        "type": "array"
       }
      ],
      "input": "day = [3, 5, 8, 12, 15, 19, 24, 30], dich = 31",
      "output": "12 + 19 = 31 sau 6 lần xét",
      "problem": "Dãy thẻ giá đã sắp xếp tăng dần là 3, 5, 8, 12, 15, 19, 24, 30 (nghìn đồng). Tìm hai thẻ có tổng đúng 31 nghìn đồng bằng hai con trỏ từ hai đầu, in cặp tìm được và số lần xét cặp.",
      "proof": "Giả sử hai con trỏ đang ở hai đầu của đoạn còn lại và cặp đúng, nếu có, nằm trong đoạn này. Nếu tổng hai đầu nhỏ hơn đích, đầu trái cộng với phần tử lớn nhất còn lại vẫn nhỏ hơn đích, nên đầu trái không ghép được với ai và loại nó không làm mất cặp đúng. Nếu tổng lớn hơn đích, đầu phải cộng với phần tử nhỏ nhất còn lại đã vượt đích, nên đầu phải cũng không ghép được với ai. Mỗi bước giữ nguyên khả năng tìm thấy cặp đúng trong đoạn còn lại, và đoạn ngắn đi một phần tử, nên thuật toán dừng sau tối đa 7 lần xét.",
      "pseudo": "trai ← vị trí đầu dãy, phai ← vị trí cuối dãy\ndem ← 0\nTRONG KHI trai < phai:\n    dem ← dem + 1\n    tổng ← day[trai] + day[phai]\n    NẾU tong = dich THÌ:\n        IN day[trai], day[phai] và dem; DỪNG\n    NẾU tổng < dich THÌ:\n        trai ← trai + 1\n    NẾU KHÔNG THÌ:\n        phai ← phai − 1\nIN không có cặp nào",
      "python": "day = [3, 5, 8, 12, 15, 19, 24, 30]\ndich = 31\ntrai = 0\nphai = len(day) - 1\ndem = 0\nwhile trai < phai:\n    dem = dem + 1\n    tong = day[trai] + day[phai]\n    if tong == dich:\n        print(str(day[trai]) + \" + \" + str(day[phai]) + \" = \" + str(dich) + \" sau \" + str(dem) + \" lần xét\")\n        break\n    elif tong < dich:\n        trai = trai + 1\n    else:\n        phai = phai - 1",
      "scratch": "khi bấm cờ xanh\nđặt [trái v] thành (1)\nđặt [phải v] thành (độ dài của [dãy v])\nđặt [đếm v] thành (0)\nđặt [tìm thấy v] thành (0)\nlặp lại cho đến khi <<(trái) > ((phải) - (1))> hoặc <(tìm thấy) = (1)>>\n  thay đổi [đếm v] một lượng (1)\n  đặt [tổng v] thành ((mục (trái) của [dãy v]) + (mục (phải) của [dãy v]))\n  nếu <(tong) = (đích)> thì\n    đặt [tìm thấy v] thành (1)\n  nếu không thì\n    nếu <(tong) < (đích)> thì\n      thay đổi [trái v] một lượng (1)\n    nếu không thì\n      thay đổi [phải v] một lượng (-1)",
      "table": {
       "head": [
        "Lần xét",
        "Con trỏ trái",
        "Con trỏ phải",
        "Tổng",
        "Quyết định"
       ],
       "rows": [
        [
         "1",
         "3",
         "30",
         "33",
         "33 > 31: loại 30, lùi con trỏ phải"
        ],
        [
         "2",
         "3",
         "24",
         "27",
         "27 < 31: loại 3, tiến con trỏ trái"
        ],
        [
         "3",
         "5",
         "24",
         "29",
         "29 < 31: loại 5, tiến con trỏ trái"
        ],
        [
         "4",
         "8",
         "24",
         "32",
         "32 > 31: loại 24, lùi con trỏ phải"
        ],
        [
         "5",
         "8",
         "19",
         "27",
         "27 < 31: loại 8, tiến con trỏ trái"
        ],
        [
         "6",
         "12",
         "19",
         "31",
         "31 = 31: tìm thấy cặp"
        ]
       ]
      },
      "variant": "Với đích 32 trên cùng dãy, hai con trỏ xét lần lượt 3 + 30, 3 + 24, 5 + 24, 8 + 24 và tìm thấy 8 + 24 = 32 sau 4 lần xét. Nếu dãy chưa sắp xếp, phải sắp xếp trước (chi phí sắp xếp tính riêng) hoặc dùng bảng băm ở nút 3.3 để tìm số còn thiếu dich − x cho từng phần tử."
     },
     "scenario": "Tám thẻ giá đã xếp tăng dần: 3, 5, 8, 12, 15, 19, 24, 30 (nghìn đồng). Em cần chọn hai thẻ cộng lại đúng 31 nghìn đồng. Thay vì thử mọi cặp, em đặt một ngón tay ở thẻ nhỏ nhất và một ngón tay ở thẻ lớn nhất: tổng còn nhỏ thì nhích ngón trái sang phải, tổng quá lớn thì nhích ngón phải sang trái.",
     "slug": "hai-con-tro",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp while với hai chỉ số trái, phải và rẽ nhánh theo tổng là bài Python điển hình; đếm số lần xét cặp cho thấy rõ lợi thế so với thử mọi cặp."
      },
      {
       "bang": "M1",
       "why": "Chứng minh đầu bị loại không thể thuộc cặp đúng là lập luận bất biến và loại trừ, đúng chất toán – logic; số cặp thử toàn bộ là tổ hợp chập 2."
      },
      {
       "bang": "D1",
       "why": "Hai nhân vật đứng ở hai đầu hàng thẻ số trong Scratch, tiến vào giữa theo tổng hai thẻ đang đứng, là hoạt cảnh trực quan cho trò chơi tìm cặp số."
      }
     ],
     "title": "Hai con trỏ — tìm cặp có tổng đích"
    },
    {
     "code": "3.8",
     "exercises": [
      {
       "hint": "Kiểm tra cuối khối: 12, 45 (lớn hơn 38, dừng ở khối 2), quét 16, 23, 38. Tổng 5 lần kiểm tra, vị trí 6.",
       "level": "Dễ",
       "task": "Tìm số 38 trong dãy bài mẫu bằng tìm nhảy khối 4, ghi các phần tử đã kiểm tra."
      },
      {
       "hint": "Khối 5 = √25. Kiểm tra cuối khối rồi quét trong khối; đếm cả hai giai đoạn.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm nhảy cho dãy 25 số đã sắp xếp tự chọn, khối 5, in vị trí và số lần kiểm tra."
      },
      {
       "hint": "Khối dài b: nhảy khoảng n/b lần, quét tối đa b lần. Tổng n/b + b nhỏ nhất khi n/b = b, tức b = √n, tổng khoảng 2√n.",
       "level": "Nâng cao",
       "task": "Vì sao khối dài √n là tối ưu? Lập luận cân bằng số lần nhảy và độ dài quét."
      },
      {
       "hint": "Tuần tự 1 000 000; nhảy khoảng 2 000; nhị phân khoảng 20. Tìm nhảy được chọn khi nhảy ngược đắt, như đọc băng từ chỉ tiến về phía trước.",
       "level": "Chuyên sâu",
       "task": "So sánh tìm nhảy, nhị phân, tuần tự trên dãy 1 000 000 số đã sắp xếp về số lần kiểm tra xấu nhất, và nêu một tình huống tìm nhảy vẫn được chọn."
      }
     ],
     "goal": "Tìm trong dãy đã sắp xếp bằng cách nhảy từng khối cố định, khi khối chứa đích thì quét tuần tự ngắn trong khối đó.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.1",
      "3.2",
      "6.6"
     ],
     "misconception": {
      "right": "Tìm nhảy tốn khoảng 2√n lần kiểm tra, chậm hơn nhị phân log n trên dãy lớn. Nó thắng ở chỗ chỉ tiến về phía trước, hợp khi việc nhảy ngược rất đắt như trên băng từ hoặc đĩa quay.",
      "wrong": "Tìm nhảy luôn nhanh hơn tìm nhị phân vì nhảy khối dài hơn."
     },
     "model": "jumpSearch",
     "predict": {
      "answer": 0,
      "explain": "Dãy tăng dần: mọi phần tử tới 45 đều nhỏ hơn 72, phần tử 105 đã vượt đích, nên đích nếu có phải nằm trong khối chứa 105, trước hoặc tại 105.",
      "options": [
       "Trong khối kết thúc bằng 105",
       "Trong khối kết thúc bằng 45",
       "Không có trong dãy"
      ],
      "q": "Khối có phần tử cuối 45 nhỏ hơn đích 72, khối tiếp theo có phần tử cuối 105 lớn hơn 72. Đích nằm ở đâu?"
     },
     "sample": {
      "formula": "Khối tối ưu dài khoảng √n: số lần nhảy khoảng n/√n = √n, quét trong khối tối đa √n. Tổng O(√n). Bài mẫu n = 16, khối 4, kiểm tra 5 lần; tuần tự xấu nhất 16 lần, nhị phân khoảng 4 lần.",
      "frames": [
       {
        "caption": "Chỉ kiểm tra phần tử cuối mỗi khối trước: 12, 45, 105, 180.",
        "hi": [
         3,
         7,
         11,
         15
        ],
        "items": [
         2,
         5,
         8,
         12,
         16,
         23,
         38,
         45,
         56,
         72,
         91,
         105,
         120,
         138,
         155,
         180
        ],
        "label": "Hình A — Mười sáu số đã sắp xếp, khối 4 số",
        "type": "array"
       },
       {
        "caption": "12 và 45 đều nhỏ hơn 72 nên cả hai khối đầu bị loại.",
        "dim": [
         0,
         1,
         2,
         4,
         5,
         6
        ],
        "hi": [
         3,
         7
        ],
        "items": [
         2,
         5,
         8,
         12,
         16,
         23,
         38,
         45,
         56,
         72,
         91,
         105,
         120,
         138,
         155,
         180
        ],
        "label": "Hình B — Nhảy qua hai khối đầu",
        "type": "array"
       },
       {
        "caption": "Cuối khối 105 lớn hơn 72: đích nằm trong [56, 72, 91, 105], quét ngắn từ 56.",
        "dim": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "hi": [
         8,
         11
        ],
        "items": [
         2,
         5,
         8,
         12,
         16,
         23,
         38,
         45,
         56,
         72,
         91,
         105,
         120,
         138,
         155,
         180
        ],
        "label": "Hình C — Khối thứ ba chứa đích",
        "type": "array"
       },
       {
        "caption": "Ba lần kiểm tra cuối khối và hai lần quét trong khối: 12, 45, 105, 56, 72.",
        "done": [
         9
        ],
        "items": [
         2,
         5,
         8,
         12,
         16,
         23,
         38,
         45,
         56,
         72,
         91,
         105,
         120,
         138,
         155,
         180
        ],
        "label": "Hình Z — Thấy 72 ở vị trí 9 sau 5 lần kiểm tra",
        "type": "array"
       }
      ],
      "input": "a = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91, 105, 120, 138, 155, 180], dich = 72, khoi = 4",
      "output": "Tìm thấy 72 ở vị trí 9\nSố lần kiểm tra: 5",
      "problem": "Tìm số 72 trong dãy đã sắp xếp [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91, 105, 120, 138, 155, 180] bằng tìm nhảy khối 4, đếm số lần kiểm tra.",
      "proof": "Các khối bị nhảy qua có phần tử cuối nhỏ hơn đích nên mọi phần tử trong khối đều nhỏ hơn đích. Khối dừng lại có phần tử cuối lớn hơn hoặc bằng đích nên đích nếu tồn tại phải ở trong khối này, quét tuần tự sẽ thấy. 72 ở vị trí 9 sau 5 lần kiểm tra.",
      "pseudo": "khoi ← căn bậc hai của n làm tròn\nLẶP kiểm tra cuối khối cho tới khi ≥ đích\nquét tuần tự trong khối đó",
      "python": "a = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91, 105, 120, 138, 155, 180]\ndich = 72\nkhoi = 4\nkiem_tra = 0\ncuoi = khoi\nwhile cuoi <= len(a):\n    kiem_tra = kiem_tra + 1\n    if a[cuoi - 1] >= dich:\n        break\n    cuoi = cuoi + khoi\nvi_tri = -1\nfor i in range(cuoi - khoi, min(cuoi, len(a))):\n    kiem_tra = kiem_tra + 1\n    if a[i] == dich:\n        vi_tri = i\n        break\nprint(\"Tìm thấy\", dich, \"ở vị trí\", vi_tri)\nprint(\"Số lần kiểm tra:\", kiem_tra)",
      "scratch": "khi bấm cờ xanh\nđặt [cuối khối v] thành (4)\nlặp lại cho đến khi <(mục (cuối khối) của [a v]) ≥ (đích)>\n  thay đổi [cuối khối v] một lượng (4)\nđặt [i v] thành ((cuối khối) - (3))\nlặp lại cho đến khi <(mục (i) của [a v]) = (đích)>\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Bước",
        "Kiểm tra",
        "So với đích 72",
        "Quyết định"
       ],
       "rows": [
        [
         "Nhảy 1",
         "a[3] = 12",
         "Nhỏ hơn",
         "Nhảy qua khối 1"
        ],
        [
         "Nhảy 2",
         "a[7] = 45",
         "Nhỏ hơn",
         "Nhảy qua khối 2"
        ],
        [
         "Nhảy 3",
         "a[11] = 105",
         "Lớn hơn",
         "Đích trong khối 3"
        ],
        [
         "Quét",
         "a[8] = 56",
         "Nhỏ hơn",
         "Quét tiếp"
        ],
        [
         "Quét",
         "a[9] = 72",
         "Bằng",
         "Tìm thấy"
        ]
       ]
      },
      "variant": "Đổi đích thành 100 (không có trong dãy) và đếm kiểm tra. Thử khối 2 và khối 8 trên cùng dãy để thấy khối √n cân bằng hai giai đoạn."
     },
     "scenario": "Thư viện xếp 16 cuốn sách theo số hiệu tăng dần: 2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91, 105, 120, 138, 155, 180. Tìm cuốn 72 bằng cách quét từng cuốn thì lâu; tìm nhị phân thì nhanh nhưng phải nhảy qua lại. Tìm nhảy chia dãy thành khối 4 cuốn: xem cuối khối 12, 45 đều nhỏ hơn 72 nên nhảy qua; cuối khối tiếp theo 105 lớn hơn 72 nên cuốn cần tìm nằm trong khối này, quét ngắn 56 rồi 72 là thấy.",
     "slug": "tim-nhay",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Hai giai đoạn nhảy–quét và đếm kiểm tra là bài Python rèn vòng lặp lồng điều kiện."
      },
      {
       "bang": "M1",
       "why": "Cân bằng n/b + b tại b = √n là bài toán tối ưu có lập luận đẹp."
      }
     ],
     "title": "Tìm nhảy — nhảy khối rồi quét ngắn"
    },
    {
     "code": "3.9",
     "exercises": [
      {
       "hint": "pos = 0 + (40 − 5) × 9 / 45 = 7, đúng ngăn 40.",
       "level": "Dễ",
       "task": "Đoán vị trí của đích 40 trong dãy bài mẫu bằng công thức nội suy."
      },
      {
       "hint": "Đoán vị trí 5 ngay lần đầu: (60 − 10) × 7 / 70 = 5.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm nội suy trong [10, 20, 30, 40, 50, 60, 70, 80] tìm 60, in các vị trí đoán."
      },
      {
       "hint": "pos = 0 + (7 − 1) × 7 / 999 = 0, mở số 1, rồi lo tăng từng một. Số 1000 làm khoảng giá trị khổng lồ nên tỉ lệ của 7 gần như 0.",
       "level": "Nâng cao",
       "task": "Cho dãy [1, 2, 3, 4, 5, 6, 7, 1000] tìm 7 bằng nội suy: ước lượng đầu tiên ở vị trí nào và vì sao thuật toán bò chậm?"
      },
      {
       "hint": "Dữ liệu gần đều và rất lớn: nội suy. Dữ liệu không rõ phân bố hoặc cần bảo đảm thời gian: nhị phân với O(log n) chắc chắn.",
       "level": "Chuyên sâu",
       "task": "Khi nào chọn nội suy, khi nào chọn nhị phân? Nêu tiêu chí dựa trên phân bố dữ liệu và rủi ro trường hợp xấu."
      }
     ],
     "goal": "Tìm trong dãy đã sắp xếp và phân bố đều bằng cách ước lượng vị trí đích theo tỉ lệ giá trị, như mở từ điển đoán trang theo chữ cái đầu.",
     "grades": [
      5
     ],
     "links": [
      "3.2",
      "3.8",
      "6.7"
     ],
     "misconception": {
      "right": "Chỉ khi dữ liệu phân bố đều. Dữ liệu lệch mạnh, như nhiều số nhỏ dồn đầu và một số khổng lồ cuối dãy, ước lượng sai liên tục và có thể chậm hơn cả tuần tự trong trường hợp xấu.",
      "wrong": "Tìm nội suy luôn nhanh hơn tìm nhị phân vì đoán thông minh hơn."
     },
     "model": "interpolationSearch",
     "predict": {
      "answer": 0,
      "explain": "Vị trí đoán = 0 + (35 − 5) × 9 / (50 − 5) = 30 × 9 / 45 = 6. Dữ liệu đều nhau nên đoán trúng ngay.",
      "options": [
       "Vị trí 6, đúng ngay ngăn 35",
       "Vị trí 4, giữa dãy",
       "Vị trí 9, cuối dãy"
      ],
      "q": "Dãy [5, 10, 15, 20, 25, 30, 35, 40, 45, 50], đích 35. Công thức nội suy đoán vị trí nào?"
     },
     "sample": {
      "formula": "Vị trí đoán = lo + (đích − a[lo]) × (hi − lo) / (a[hi] − a[lo]). Dữ liệu đều: trung bình O(log log n) lần mở. Dữ liệu lệch xấu: O(n). Bài mẫu đoán trúng trong 1 lần.",
      "frames": [
       {
        "caption": "Các ngăn cách đều 5 đơn vị, từ 5 tới 50.",
        "hi": [
         0,
         9
        ],
        "items": [
         5,
         10,
         15,
         20,
         25,
         30,
         35,
         40,
         45,
         50
        ],
        "label": "Hình A — Mười ngăn số đều nhau",
        "type": "bars"
       },
       {
        "caption": "35 cách đầu 30 trên tổng khoảng 45, tức 2/3 dãy: đoán vị trí 6.",
        "hi": [
         6
        ],
        "items": [
         5,
         10,
         15,
         20,
         25,
         30,
         35,
         40,
         45,
         50
        ],
        "label": "Hình B — Ước lượng theo tỉ lệ giá trị",
        "type": "bars"
       },
       {
        "caption": "Một lần mở là trúng vì dữ liệu phân bố đều hoàn hảo.",
        "done": [
         6
        ],
        "items": [
         5,
         10,
         15,
         20,
         25,
         30,
         35,
         40,
         45,
         50
        ],
        "label": "Hình C — Mở vị trí 6, đúng 35",
        "type": "bars"
       },
       {
        "caption": "Nhị phân mở 25, 40, 35: ba lần. Nội suy thắng khi dữ liệu đều.",
        "done": [
         0
        ],
        "items": [
         1,
         3
        ],
        "label": "Hình Z — Nội suy 1 lần, nhị phân 3 lần",
        "labels": [
         "nội suy",
         "nhị phân"
        ],
        "type": "bars"
       }
      ],
      "input": "a = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50], dich = 35",
      "output": "Vị trí đoán: 6, giá trị 35\nSố lần mở ngăn: 1",
      "problem": "Tìm số 35 trong dãy [5, 10, 15, 20, 25, 30, 35, 40, 45, 50] bằng tìm nội suy, so số lần mở ngăn với tìm nhị phân.",
      "proof": "Công thức đặt đích vào đúng tỉ lệ của nó trong khoảng giá trị [a[lo], a[hi]] rồi chiếu tỉ lệ đó lên khoảng vị trí [lo, hi]. Với dữ liệu cách đều, tỉ lệ giá trị bằng tỉ lệ vị trí nên đoán trúng: (35 − 5)/(50 − 5) = 2/3 và vị trí 6 cũng là 2/3 của khoảng 0–9.",
      "pseudo": "LẶP khi đích còn trong khoảng [a[lo], a[hi]]:\n    pos ← lo + (đích − a[lo]) × (hi − lo) / (a[hi] − a[lo])\n    NẾU a[pos] = đích: tìm thấy\n    NẾU a[pos] < đích: lo ← pos + 1, NGƯỢC LẠI hi ← pos − 1",
      "python": "a = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50]\ndich = 35\nlo, hi = 0, len(a) - 1\nmo = 0\nwhile lo <= hi and a[lo] <= dich <= a[hi]:\n    pos = lo + (dich - a[lo]) * (hi - lo) // (a[hi] - a[lo])\n    mo = mo + 1\n    print(\"Vị trí đoán:\", str(pos) + \", giá trị\", a[pos])\n    if a[pos] == dich:\n        break\n    if a[pos] < dich:\n        lo = pos + 1\n    else:\n        hi = pos - 1\nprint(\"Số lần mở ngăn:\", mo)",
      "scratch": "khi bấm cờ xanh\nđặt [lo v] thành (1)\nđặt [hi v] thành (10)\nlặp lại cho đến khi <(mục (pos) của [a v]) = (đích)>\n  đặt [pos v] thành (làm tròn xuống ((lo) + (((đích) - (mục (lo) của [a v])) * ((hi) - (lo)) / ((mục (hi) của [a v]) - (mục (lo) của [a v])))))\n  nếu <(mục (pos) của [a v]) < (đích)> thì\n    đặt [lo v] thành ((pos) + (1))\n  nếu không thì\n    đặt [hi v] thành ((pos) - (1))",
      "table": {
       "head": [
        "Cách tìm",
        "Các ngăn đã mở",
        "Số lần mở"
       ],
       "rows": [
        [
         "Nội suy",
         "35 (vị trí 6)",
         "1"
        ],
        [
         "Nhị phân",
         "25 (vị trí 4), 40 (vị trí 7), 35 (vị trí 6)",
         "3"
        ],
        [
         "Tuần tự",
         "5, 10, 15, 20, 25, 30, 35",
         "7"
        ]
       ]
      },
      "variant": "Thử dãy lệch [2, 4, 6, 8, 10, 12, 14, 100] tìm 14: ước lượng bị số 100 kéo lệch, đếm số lần mở và so với nhị phân."
     },
     "scenario": "Mười ngăn tủ đánh số đều nhau 5, 10, 15, 20, 25, 30, 35, 40, 45, 50. Tìm ngăn 35, em không mở giữa dãy như nhị phân mà đoán theo tỉ lệ: 35 nằm cách 5 một khoảng 30 trên tổng khoảng 45, tức khoảng hai phần ba dãy, vị trí 6. Mở đúng ngăn 35 ngay lần đầu. Từ điển cũng vậy: chữ T nằm gần cuối sách, không ai mở giữa sách tìm chữ T.",
     "slug": "tim-noi-suy",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Công thức tỉ lệ và vòng lặp thu hẹp khoảng là bài Python rèn phép chia nguyên cẩn thận."
      },
      {
       "bang": "M1",
       "why": "Tỉ lệ giá trị chiếu lên tỉ lệ vị trí là toán tỉ lệ thức lớp 5 đặt trong tìm kiếm."
      }
     ],
     "title": "Tìm nội suy — đoán vị trí theo giá trị"
    },
    {
     "code": "3.10",
     "exercises": [
      {
       "hint": "(5,1), (5,2), (5,1), (5,2), (5,1), (5,2), (5,3). Ứng viên 5, đếm thật 5 trên 7, là đa số.",
       "level": "Dễ",
       "task": "Chạy tay Boyer–Moore cho [5, 5, 3, 5, 3, 5, 5], ghi ứng viên và bộ đếm sau mỗi phiếu."
      },
      {
       "hint": "Ứng viên a, xuất hiện 4 trên 7, là đa số.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm phần tử đa số của [\"a\", \"b\", \"a\", \"c\", \"a\", \"b\", \"a\"] kèm kiểm chứng."
      },
      {
       "hint": "Ứng viên sống sót là 3 với bộ đếm 1, nhưng 3 chỉ xuất hiện 1 trên 3, không hơn một nửa. Không kiểm chứng sẽ kết luận sai.",
       "level": "Nâng cao",
       "task": "Dãy [1, 2, 3] không có đa số. Thuật toán cho ứng viên nào và vì sao kiểm chứng là bắt buộc?"
      },
      {
       "hint": "Đa số có hơn n/2 phiếu, phiếu khác ít hơn n/2. Mỗi cặp triệt tiêu tiêu tốn một phiếu đa số và một phiếu khác; phiếu khác hết trước, đa số còn dư nên sống sót.",
       "level": "Chuyên sâu",
       "task": "Chứng minh phần tử đa số không thể bị triệt tiêu hết: giả sử mọi phiếu khác ghép cặp với nó."
      }
     ],
     "goal": "Tìm phần tử chiếm hơn một nửa dãy chỉ với một ứng viên và một bộ đếm, bằng cách cho các phần tử khác nhau triệt tiêu lẫn nhau từng cặp.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.7",
      "1.9",
      "7.7"
     ],
     "misconception": {
      "right": "Thuật toán chỉ bảo đảm nếu có phần tử đa số thì nó là ứng viên sống sót. Không có đa số, ứng viên vẫn sống sót một ai đó, nên bắt buộc đếm lại để kiểm chứng hơn một nửa.",
      "wrong": "Ứng viên sống sót cuối cùng chắc chắn là phần tử đa số, không cần kiểm chứng."
     },
     "model": "boyerMoore",
     "predict": {
      "answer": 0,
      "explain": "2,2 đưa ứng viên 2 lên đếm 2; hai phiếu 1 triệt tiêu về 0; phiếu 1 thứ ba thành ứng viên mới với đếm 1.",
      "options": [
       "Ứng viên 1, bộ đếm 1",
       "Ứng viên 2, bộ đếm 2",
       "Ứng viên 1, bộ đếm 3"
      ],
      "q": "Dãy [2, 2, 1, 1, 1, 2, 2], sau năm phiếu đầu ứng viên và bộ đếm là gì?"
     },
     "sample": {
      "formula": "Một lượt quét giữ ứng viên và bộ đếm: O(n) thời gian, O(1) bộ nhớ, cộng một lượt kiểm chứng. Đếm tần suất 1.7 tốn bộ nhớ theo số loại khác nhau.",
      "frames": [
       {
        "caption": "Bộ đếm bắt đầu bằng 0, phiếu đầu tiên sẽ thành ứng viên.",
        "hi": [
         0
        ],
        "items": [
         2,
         2,
         1,
         1,
         1,
         2,
         2
        ],
        "label": "Hình A — Bảy phiếu, chưa có ứng viên",
        "type": "array"
       },
       {
        "caption": "Phiếu giống ứng viên làm bộ đếm tăng.",
        "done": [
         0,
         1
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         2,
         2,
         1,
         1,
         1,
         2,
         2
        ],
        "label": "Hình B — Hai phiếu cơm, ứng viên 2 đếm 2",
        "type": "array"
       },
       {
        "caption": "Hai phiếu phở đưa bộ đếm về 0, phiếu phở thứ ba thành ứng viên 1 đếm 1.",
        "dim": [
         0,
         1,
         2,
         3
        ],
        "hi": [
         4
        ],
        "items": [
         2,
         2,
         1,
         1,
         1,
         2,
         2
        ],
        "label": "Hình C — Phiếu phở triệt tiêu dần",
        "type": "array"
       },
       {
        "caption": "Hai phiếu cơm cuối triệt tiêu ứng viên phở rồi đưa cơm lên ngôi. Đếm lại: cơm 4 phiếu, hơn một nửa của 7.",
        "done": [
         0,
         1,
         5,
         6
        ],
        "items": [
         2,
         2,
         1,
         1,
         1,
         2,
         2
        ],
        "label": "Hình Z — Ứng viên 2 sống sót, kiểm chứng 4 trên 7",
        "type": "array"
       }
      ],
      "input": "phieu = [2, 2, 1, 1, 1, 2, 2]",
      "output": "Ứng viên: 2\nSố phiếu của ứng viên: 4 trên 7\nĐa số: True",
      "problem": "Bảy phiếu [2, 2, 1, 1, 1, 2, 2] (2 là cơm, 1 là phở). Tìm món chiếm hơn một nửa số phiếu bằng Boyer–Moore rồi kiểm chứng.",
      "proof": "Mỗi lần bộ đếm giảm là một cặp phiếu khác nhau triệt tiêu nhau. Phần tử đa số có hơn n/2 phiếu nên dù mọi phiếu khác ghép cặp triệt tiêu với nó, nó vẫn còn dư và phải là ứng viên sống sót. Kiểm chứng cơm có 4 phiếu, 4 > 7/2 nên đúng là đa số.",
      "pseudo": "ung_vien ← trống, dem ← 0\nLẶP QUA từng phiếu x:\n    NẾU dem = 0: ung_vien ← x, dem ← 1\n    NẾU x = ung_vien: dem ← dem + 1\n    NGƯỢC LẠI: dem ← dem − 1\nđếm lại ung_vien, kiểm tra > n/2",
      "python": "phieu = [2, 2, 1, 1, 1, 2, 2]\nung_vien = None\ndem = 0\nfor x in phieu:\n    if dem == 0:\n        ung_vien = x\n        dem = 1\n    elif x == ung_vien:\n        dem = dem + 1\n    else:\n        dem = dem - 1\nso_phieu = phieu.count(ung_vien)\nprint(\"Ứng viên:\", ung_vien)\nprint(\"Số phiếu của ứng viên:\", so_phieu, \"trên\", len(phieu))\nprint(\"Đa số:\", so_phieu * 2 > len(phieu))",
      "scratch": "khi bấm cờ xanh\nđặt [đếm v] thành (0)\nđặt [i v] thành (1)\nlặp lại (độ dài của [phiếu v]) lần\n  nếu <(đếm) = (0)> thì\n    đặt [ứng viên v] thành (mục (i) của [phiếu v])\n    đặt [đếm v] thành (1)\n  nếu không thì\n    nếu <(mục (i) của [phiếu v]) = (ứng viên)> thì\n      thay đổi [đếm v] một lượng (1)\n    nếu không thì\n      thay đổi [đếm v] một lượng (-1)\n  thay đổi [i v] một lượng (1)",
      "table": {
       "head": [
        "Phiếu xét",
        "Ứng viên",
        "Bộ đếm",
        "Diễn biến"
       ],
       "rows": [
        [
         "2",
         "2",
         "1",
         "Ứng viên mới"
        ],
        [
         "2",
         "2",
         "2",
         "Giống ứng viên, tăng"
        ],
        [
         "1",
         "2",
         "1",
         "Khác, triệt tiêu một cặp"
        ],
        [
         "1",
         "2",
         "0",
         "Triệt tiêu hết"
        ],
        [
         "1",
         "1",
         "1",
         "Ứng viên mới"
        ],
        [
         "2",
         "1",
         "0",
         "Triệt tiêu hết"
        ],
        [
         "2",
         "2",
         "1",
         "Ứng viên sống sót"
        ],
        [
         "Kiểm chứng",
         "2",
         "4 phiếu thật",
         "4 > 3,5: đa số"
        ]
       ]
      },
      "variant": "Thử dãy không có đa số [1, 2, 3, 1, 2]: ứng viên sống sót là ai và kiểm chứng bác bỏ thế nào? Mở rộng tìm phần tử chiếm hơn một phần ba bằng hai ứng viên."
     },
     "scenario": "Bảy phiếu bầu món ăn: cơm, cơm, phở, phở, phở, cơm, cơm — mã hóa thành [2, 2, 1, 1, 1, 2, 2]. Món nào chiếm hơn nửa số phiếu? Thay vì đếm tần suất mọi món, em giữ một ứng viên và bộ đếm: gặp phiếu giống ứng viên thì đếm tăng, khác thì đếm giảm như hai phiếu khác nhau triệt tiêu nhau, đếm về 0 thì phiếu tiếp theo thành ứng viên mới. Ứng viên sống sót cuối cùng là món đa số nếu có, kiểm chứng lại bằng một lượt đếm.",
     "slug": "phan-tu-da-so",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Ứng viên + bộ đếm một lượt là bài Python ngắn mà sâu, thường gặp trong đề tư duy."
      },
      {
       "bang": "M1",
       "why": "Ghép cặp triệt tiêu và lập luận hơn một nửa là chứng minh tổ hợp đẹp."
      }
     ],
     "title": "Phần tử đa số Boyer–Moore — một ứng viên"
    },
    {
     "code": "3.11",
     "exercises": [
      {
       "hint": "LPS = [0, 0, 1, 2, 3, 0]: ABAB có tiền tố-hậu tố AB, ABABA có ABA, ký tự C phá vỡ nên về 0.",
       "level": "Dễ",
       "task": "Lập bảng LPS cho mẫu ABABAC bằng tay."
      },
      {
       "hint": "Dùng lại code bài mẫu đổi văn bản và mẫu; nhớ vị trí đếm từ 0.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm mẫu \"tin hoc\" trong một câu tiếng Việt không dấu bằng KMP, in vị trí."
      },
      {
       "hint": "Khi lệch, mọi vị trí bắt đầu bị trượt qua đều mâu thuẫn với phần đã khớp; LPS giữ lại hậu tố dài nhất còn có thể là tiền tố, nên vị trí khớp khả thi tiếp theo không bị bỏ qua.",
       "level": "Nâng cao",
       "task": "Vì sao con trỏ văn bản không bao giờ lùi mà thuật toán vẫn không bỏ sót vị trí khớp?"
      },
      {
       "hint": "Ngây thơ khoảng 10^9 lần so sánh xấu nhất; KMP khoảng 1 001 000 lần. Chênh lệch quyết định khi mẫu tự lặp và văn bản dài.",
       "level": "Chuyên sâu",
       "task": "So sánh KMP với tìm văn bản ngây thơ 3.5 trên văn bản 1 000 000 ký tự toàn A và mẫu 1 000 ký tự A...AB về số so sánh xấu nhất."
      }
     ],
     "goal": "Tìm mẫu trong văn bản mà không bao giờ quay lui con trỏ văn bản, nhờ bảng tiền tố cho biết khi lệch thì mẫu trượt bao nhiêu là đủ.",
     "grades": [
      5
     ],
     "links": [
      "3.5",
      "4.3",
      "6.6"
     ],
     "misconception": {
      "right": "KMP vẫn nhìn mỗi ký tự văn bản đúng một lần; nó nhanh vì không so lại các ký tự đã biết khớp. Tổng số lần so sánh là O(n + m) thay vì O(n × m) xấu nhất của cách ngây thơ.",
      "wrong": "KMP nhanh vì nó bỏ qua không kiểm tra một số ký tự của văn bản."
     },
     "model": "kmpSearch",
     "predict": {
      "answer": 0,
      "explain": "Phần đã khớp ABAB có hậu tố AB cũng là tiền tố của mẫu, LPS tại vị trí đó bằng 2. KMP giữ 2 ký tự đã khớp và so tiếp, không so lại từ đầu.",
      "options": [
       "Giữ AB (2 ký tự), không quay về 0",
       "Quay về đầu mẫu, giữ 0 ký tự",
       "Giữ ABA (3 ký tự)"
      ],
      "q": "Mẫu ABABCABAB có bảng LPS [0, 0, 1, 2, 0, 1, 2, 3, 4]. Đang khớp được ABAB rồi gặp ký tự lệch. Mẫu trượt để giữ lại tiền tố nào?"
     },
     "sample": {
      "formula": "Tiền xử lí mẫu O(m), quét văn bản O(n): tổng O(n + m) lần so sánh. Bài mẫu KMP 23 lần so với ngây thơ 29 lần; chênh lệch lớn dần khi mẫu tự lặp nhiều và văn bản dài.",
      "frames": [
       {
        "caption": "Mẫu dài 9 ký tự, văn bản dài 19 ký tự. Bảng LPS của mẫu là [0, 0, 1, 2, 0, 1, 2, 3, 4].",
        "label": "Hình A — Văn bản và mẫu",
        "note": "Khớp ABAB rồi lệch ở ký tự thứ năm: D gặp C.",
        "offset": 0,
        "pattern": "ABABCABAB",
        "patternHi": [
         0,
         1,
         2,
         3
        ],
        "patternLabel": "Mẫu",
        "text": "ABABDABACDABABCABAB",
        "textHi": [
         0,
         1,
         2,
         3
        ],
        "textLabel": "Văn bản",
        "type": "textalign"
       },
       {
        "caption": "LPS giữ lại tiền tố AB đã khớp; con trỏ văn bản đứng yên tại D, mẫu trượt lên.",
        "label": "Hình B — Lệch nhưng không quay lui",
        "note": "So D với A tại vị trí mẫu 2, lệch tiếp, trượt về 0 mà văn bản không lùi.",
        "offset": 2,
        "pattern": "ABABCABAB",
        "patternHi": [
         2
        ],
        "patternLabel": "Mẫu trượt",
        "text": "ABABDABACDABABCABAB",
        "textHi": [
         4
        ],
        "textLabel": "Văn bản",
        "type": "textalign"
       },
       {
        "caption": "Từ vị trí 10 của văn bản, mẫu khớp liên tục ABABCAB.",
        "label": "Hình C — Mẫu khớp dần từ vị trí 10",
        "note": "Bảy ký tự đầu của mẫu đã khớp.",
        "offset": 10,
        "pattern": "ABABCABAB",
        "patternHi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6
        ],
        "patternLabel": "Mẫu",
        "text": "ABABDABACDABABCABAB",
        "textHi": [
         10,
         11,
         12,
         13,
         14,
         15,
         16
        ],
        "textLabel": "Văn bản",
        "type": "textalign"
       },
       {
        "caption": "Khớp đủ 9 ký tự. Cách ngây thơ cần 29 lần so sánh trên cùng dữ liệu.",
        "label": "Hình Z — Tìm thấy tại vị trí 10, 23 lần so sánh",
        "note": "Vị trí bắt đầu 10 (đếm từ 0).",
        "offset": 10,
        "pattern": "ABABCABAB",
        "patternHi": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "patternLabel": "Mẫu khớp",
        "text": "ABABDABACDABABCABAB",
        "textHi": [
         10,
         11,
         12,
         13,
         14,
         15,
         16,
         17,
         18
        ],
        "textLabel": "Văn bản",
        "type": "textalign"
       }
      ],
      "input": "van_ban = ABABDABACDABABCABAB, mau = ABABCABAB",
      "output": "LPS: [0, 0, 1, 2, 0, 1, 2, 3, 4]\nTìm thấy ở vị trí 10\nSo sánh KMP: 23, ngây thơ: 29",
      "problem": "Tìm mẫu ABABCABAB trong văn bản ABABDABACDABABCABAB bằng KMP. Ghi bảng LPS, vị trí tìm thấy và số lần so sánh, đối chiếu cách ngây thơ.",
      "proof": "Khi lệch sau khi khớp j ký tự, hậu tố dài nhất của phần đã khớp cũng là tiền tố của mẫu có độ dài LPS[j − 1], nên trượt mẫu tới đó không bỏ sót vị trí khớp nào và không cần so lại. Con trỏ văn bản chỉ tiến, mỗi ký tự gây tối đa một số hằng số lần so sánh, tổng O(n + m).",
      "pseudo": "lập bảng LPS cho mẫu\nj ← 0 (số ký tự mẫu đã khớp)\nLẶP QUA từng ký tự c của văn bản:\n    KHI j > 0 và c ≠ mẫu[j]: j ← LPS[j − 1]\n    NẾU c = mẫu[j]: j ← j + 1\n    NẾU j = độ dài mẫu: tìm thấy",
      "python": "van_ban = \"ABABDABACDABABCABAB\"\nmau = \"ABABCABAB\"\nlps = [0] * len(mau)\nk = 0\nfor i in range(1, len(mau)):\n    while k > 0 and mau[i] != mau[k]:\n        k = lps[k - 1]\n    if mau[i] == mau[k]:\n        k = k + 1\n    lps[i] = k\nprint(\"LPS:\", lps)\nso_sanh = 0\nj = 0\nvi_tri = -1\nfor i, c in enumerate(van_ban):\n    while True:\n        so_sanh = so_sanh + 1\n        if c == mau[j]:\n            j = j + 1\n            break\n        if j == 0:\n            break\n        j = lps[j - 1]\n    if j == len(mau):\n        vi_tri = i - j + 1\n        break\nprint(\"Tìm thấy ở vị trí\", vi_tri)\nprint(\"So sánh KMP:\", str(so_sanh) + \", ngây thơ: 29\")",
      "scratch": "khi bấm cờ xanh\nnói [Lập bảng LPS cho mẫu, quét văn bản một lượt, lệch thì trượt mẫu theo LPS chứ không quay lui văn bản.]",
      "table": {
       "head": [
        "Giai đoạn",
        "Diễn biến",
        "So sánh tích lũy"
       ],
       "rows": [
        [
         "Lập LPS",
         "[0, 0, 1, 2, 0, 1, 2, 3, 4]",
         "—"
        ],
        [
         "Quét tới vị trí 4",
         "Khớp ABAB, lệch D/C, trượt giữ AB rồi về 0",
         "7"
        ],
        [
         "Quét tới vị trí 9",
         "Khớp ABA, lệch C, trượt về 0; D lệch ngay",
         "14"
        ],
        [
         "Quét vị trí 10–18",
         "Khớp đủ ABABCABAB",
         "23"
        ],
        [
         "Đối chiếu ngây thơ",
         "Quay lui so lại nhiều lần",
         "29"
        ]
       ]
      },
      "variant": "Thử mẫu tự lặp mạnh AAAAAB trong văn bản toàn A dài: cách ngây thơ so lại rất nhiều, KMP vẫn tuyến tính. Đếm so sánh cả hai cách bằng chương trình."
     },
     "scenario": "Tìm mẫu ABABCABAB trong văn bản ABABDABACDABABCABAB. Cách ngây thơ mỗi lần lệch lại quay về đầu mẫu và so lại từ đầu, lãng phí. KMP tiền xử lí mẫu thành bảng tiền tố LPS: tại mỗi vị trí, tiền tố dài nhất của mẫu cũng là hậu tố của phần đã khớp. Khi lệch, mẫu trượt tới vị trí mà phần khớp sẵn được tái dùng, con trỏ văn bản chỉ tiến về phía trước.",
     "slug": "kmp-khong-quay-lui",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng LPS và vòng lặp hai con trỏ là bài Python nâng cao kinh điển của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Tiền tố–hậu tố chung dài nhất là bài toán chuỗi có lập luận tổ hợp rõ ràng."
      }
     ],
     "title": "KMP — tìm mẫu không quay lui"
    },
    {
     "code": "3.12",
     "exercises": [
      {
       "hint": "Từ đầu cả ba bit đều 1: có thể có. Từ sau có bit 5 bằng 0: chắc chắn chưa thêm.",
       "level": "Dễ",
       "task": "Bộ lọc 8 bit đã bật bit 1, 3, 6. Một từ băm tới bit 3, 6, 1; từ khác băm tới 3, 5, 6. Kết luận cho từng từ?"
      },
      {
       "hint": "Dùng lại hàm băm minh họa của bài mẫu với m = 16; ghi rõ từ nào bị báo nhầm nếu có.",
       "level": "Trung bình",
       "task": "Viết chương trình Python bộ lọc Bloom 16 bit thêm 5 từ tự chọn rồi kiểm tra 3 từ, in kết quả."
      },
      {
       "hint": "Bit có thể đang dùng chung cho phần tử khác; tắt đi sẽ làm phần tử kia bị báo chắc chắn không dù đã thêm, phá vỡ bảo đảm không báo nhầm âm tính.",
       "level": "Nâng cao",
       "task": "Vì sao không xóa được phần tử khỏi bộ lọc Bloom thường bằng cách tắt các bit của nó?"
      },
      {
       "hint": "Lưu trực tiếp khoảng 300 MB; Bloom khoảng 12,5 MB. Báo nhầm dương tính chặn nhầm một trang lành, cần kiểm tra lại bằng danh sách thật khi Bloom nói có thể có.",
       "level": "Chuyên sâu",
       "task": "Một hệ thống có 10 triệu địa chỉ web độc hại, mỗi địa chỉ 30 byte. So sánh bộ nhớ lưu trực tiếp với Bloom 10 bit mỗi phần tử, và nêu rủi ro báo nhầm trong ứng dụng này."
      }
     ],
     "goal": "Kiểm tra một phần tử có thể đã có trong tập hay chắc chắn chưa có, bằng một dãy bit nhỏ và nhiều hàm băm, chấp nhận báo nhầm dương tính để tiết kiệm bộ nhớ.",
     "grades": [
      5
     ],
     "links": [
      "3.3",
      "7.7",
      "6.6",
      "8.11"
     ],
     "misconception": {
      "right": "Có chỉ nghĩa là có thể có, vì các phần tử khác có thể đã bật trùng các bit đó. Chắc chắn chỉ ở phía không: một bit 0 là chưa từng thêm.",
      "wrong": "Bộ lọc Bloom trả lời có nghĩa là phần tử chắc chắn nằm trong tập."
     },
     "model": "bloomFilter",
     "predict": {
      "answer": 0,
      "explain": "Nếu từ đã được thêm, cả ba bit của nó đã bị bật thành 1 và không bao giờ tắt. Một bit 0 chứng minh từ chưa từng được thêm: Bloom không bao giờ báo nhầm âm tính.",
      "options": [
       "Từ chắc chắn chưa từng được thêm",
       "Từ có thể đã được thêm",
       "Bộ lọc đã hỏng"
      ],
      "q": "Kiểm tra một từ thấy một trong ba bit của nó bằng 0. Kết luận chắc chắn là gì?"
     },
     "sample": {
      "formula": "Thêm và kiểm tra đều tốn k lần băm: O(k). Bộ nhớ m bit cho n phần tử, nhỏ hơn nhiều so với lưu cả phần tử. Tỉ lệ báo nhầm tăng khi bộ lọc đầy; chọn m lớn hơn hoặc k hợp lí để giảm.",
      "frames": [
       {
        "caption": "Bộ lọc trống: chưa từ nào được thêm.",
        "items": [
         0,
         0,
         0,
         0,
         0,
         0,
         0,
         0,
         0,
         0,
         0,
         0
        ],
        "label": "Hình A — Mười hai bit toàn 0",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8",
         "9",
         "10",
         "11"
        ],
        "type": "array"
       },
       {
        "caption": "tao bật bit 0, 7, 2; cam bật 5, 1, 9; xoai bật 1, 10, 7. Bit 1 và 7 bị bật trùng.",
        "hi": [
         0,
         1,
         2,
         5,
         7,
         9,
         10
        ],
        "items": [
         1,
         1,
         1,
         0,
         0,
         1,
         0,
         1,
         0,
         1,
         1,
         0
        ],
        "label": "Hình B — Thêm tao, cam, xoai",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8",
         "9",
         "10",
         "11"
        ],
        "type": "array"
       },
       {
        "caption": "mit băm tới bit 6, 1, 8; bit 6 và 8 đang 0 nên chắc chắn chưa thêm.",
        "hi": [
         6,
         8
        ],
        "items": [
         1,
         1,
         1,
         0,
         0,
         1,
         0,
         1,
         0,
         1,
         1,
         0
        ],
        "label": "Hình C — Kiểm tra mit: bit 6 bằng 0",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8",
         "9",
         "10",
         "11"
        ],
        "type": "array"
       },
       {
        "caption": "sen băm tới bit 2, 1, 0 đều đã bật bởi tao, cam, xoai nên bộ lọc nói có thể có dù sen chưa từng thêm.",
        "done": [
         0,
         1,
         2
        ],
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         1,
         1,
         1,
         0,
         0,
         1,
         0,
         1,
         0,
         1,
         1,
         0
        ],
        "label": "Hình Z — sen bị báo nhầm dương tính",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8",
         "9",
         "10",
         "11"
        ],
        "type": "array"
       }
      ],
      "input": "them = [tao, cam, xoai], m = 12 bit, k = 3 ham bam",
      "output": "Bit đã bật: [0, 1, 2, 5, 7, 9, 10]\ncam: có thể có\nmit: chắc chắn không\nsen: có thể có",
      "problem": "Bộ lọc Bloom 12 bit, 3 hàm băm minh họa. Thêm ba từ tao, cam, xoai. Kiểm tra cam (đã thêm), mit (chưa thêm) và sen (chưa thêm nhưng bị báo nhầm).",
      "proof": "Bit chỉ bật từ 0 lên 1 khi thêm phần tử và không bao giờ tắt, nên phần tử đã thêm luôn có đủ k bit bằng 1: không báo nhầm âm tính. Ngược lại các phần tử khác có thể bật trùng đủ k bit của một phần tử chưa thêm, như sen với bit 2, 1, 0: báo nhầm dương tính là có thể.",
      "pseudo": "bit ← dãy m số 0\nTHÊM x: bật bit h1(x), h2(x), ..., hk(x)\nKIỂM TRA x: NẾU mọi bit hi(x) đều 1: có thể có\n            NGƯỢC LẠI: chắc chắn không",
      "python": "def bam(tu, m=12):\n    s = sum(ord(c) for c in tu)\n    s2 = sum((i + 1) * ord(c) for i, c in enumerate(tu))\n    return [s % m, (s + s2) % m, (s + 2 * s2) % m]\nbit = [0] * 12\nfor tu in [\"tao\", \"cam\", \"xoai\"]:\n    for h in bam(tu):\n        bit[h] = 1\nprint(\"Bit đã bật:\", [i for i, b in enumerate(bit) if b])\nfor tu in [\"cam\", \"mit\", \"sen\"]:\n    co_the = all(bit[h] for h in bam(tu))\n    print(tu + \":\", \"có thể có\" if co_the else \"chắc chắn không\")",
      "scratch": "khi bấm cờ xanh\nnói [Thêm phần tử thì bật k bit theo hàm băm. Kiểm tra thấy bit 0 là chắc chắn chưa có; đủ bit 1 chỉ là có thể có.]",
      "table": {
       "head": [
        "Thao tác",
        "Bit băm tới",
        "Kết quả"
       ],
       "rows": [
        [
         "Thêm tao",
         "0, 7, 2",
         "Bật 3 bit"
        ],
        [
         "Thêm cam",
         "5, 1, 9",
         "Bật 3 bit"
        ],
        [
         "Thêm xoai",
         "1, 10, 7",
         "Bit 1, 7 đã bật sẵn"
        ],
        [
         "Kiểm tra cam",
         "5, 1, 9 đều 1",
         "Có thể có (đúng)"
        ],
        [
         "Kiểm tra mit",
         "6, 1, 8 có bit 0",
         "Chắc chắn không"
        ],
        [
         "Kiểm tra sen",
         "2, 1, 0 đều 1",
         "Có thể có (báo nhầm)"
        ]
       ]
      },
      "variant": "Tăng m lên 24 bit và kiểm tra lại sen: còn báo nhầm không? Nhận ra đánh đổi bộ nhớ lấy độ chính xác, và hàm băm ở đây là minh họa lớp học, hệ thống thật dùng hàm băm độc lập chất lượng cao."
     },
     "scenario": "Ứng dụng đọc truyện muốn biết nhanh một truyện đã tải chưa mà không lưu toàn bộ danh sách. Bộ lọc Bloom giữ 12 bit ban đầu toàn 0. Thêm một từ: băm từ bằng 3 hàm băm minh họa, bật 3 bit tương ứng thành 1. Kiểm tra một từ: cả 3 bit đều 1 thì có thể đã có; chỉ một bit 0 là chắc chắn chưa có. Từ sen chưa từng thêm nhưng cả 3 bit của nó bị các từ khác bật sẵn nên bộ lọc báo có thể có — báo nhầm dương tính, cái giá của bộ nhớ nhỏ.",
     "slug": "bo-loc-bloom",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Dãy bit, hàm băm bằng ord và kiểm tra all là bài Python gọn, rèn tư duy xác suất."
      },
      {
       "bang": "M1",
       "why": "Báo nhầm một phía và đánh đổi bộ nhớ–độ chính xác là lập luận xác suất thực tế."
      }
     ],
     "title": "Bộ lọc Bloom — chắc chắn không, hoặc có thể có"
    },
    {
     "code": "3.13",
     "exercises": [
      {
       "hint": "ba, ban, bang: cả ba nằm trong cây con của nút ba, ba tự nó là từ có dấu kết thúc.",
       "level": "Dễ",
       "task": "Trie chứa ban, bang, ba, ca. Gợi ý tiền tố ba gồm những từ nào?"
      },
      {
       "hint": "Gợi ý sa: sach, sao. sen nằm nhánh se, vo nhánh v.",
       "level": "Trung bình",
       "task": "Viết chương trình Python dựng Trie cho [\"sach\", \"sao\", \"sen\", \"vo\"] và gợi ý tiền tố \"sa\"."
      },
      {
       "hint": "Nút ti và ho là tiền tố nhưng không phải từ trong tập; nút tin vừa là từ vừa là tiền tố của tinh. Thiếu dấu kết thúc sẽ gợi ý cả tiền tố không phải từ.",
       "level": "Nâng cao",
       "task": "Vì sao cần dấu kết thúc từ, không thể coi mọi nút là một từ?"
      },
      {
       "hint": "Kiểm tra tồn tại: bảng băm O(1) trung bình, Trie O(độ dài từ), cả hai tốt. Gợi ý tiền tố: bảng băm phải quét mọi từ, Trie chỉ duyệt cây con của ho nên thắng rõ.",
       "level": "Chuyên sâu",
       "task": "So sánh Trie với bảng băm 3.3 cho hai việc: kiểm tra một từ có trong từ điển không, và gợi ý mọi từ bắt đầu bằng ho."
      }
     ],
     "goal": "Lưu tập từ thành cây mà mỗi nút là một tiền tố, để gợi ý mọi từ bắt đầu bằng phần đã gõ và kiểm tra từ tồn tại theo độ dài từ, không theo số từ.",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.4",
      "3.6",
      "3.3",
      "4.1"
     ],
     "misconception": {
      "right": "Trie không so sánh từ với nhau; mỗi nút là một tiền tố và cạnh là ký tự tiếp theo. Tìm từ tốn theo độ dài từ, gợi ý tiền tố là việc duyệt một cây con.",
      "wrong": "Trie là cây tìm kiếm nhị phân sắp xếp các từ theo thứ tự chữ cái."
     },
     "model": "triePrefix",
     "predict": {
      "answer": 0,
      "explain": "Mọi từ trong cây con dưới nút ho đều bắt đầu bằng ho: hoc, hop, hoa. tin và tinh nằm ở nhánh t khác hẳn.",
      "options": [
       "hoc, hop, hoa",
       "hoc, hop, hoa, tin, tinh",
       "Chỉ hoc"
      ],
      "q": "Trie chứa hoc, hop, hoa, tin, tinh. Gõ tiền tố ho, gợi ý gồm những từ nào?"
     },
     "sample": {
      "formula": "Thêm hoặc tìm một từ tốn O(độ dài từ). Gợi ý tiền tố tốn O(độ dài tiền tố + số ký tự của các từ gợi ý). Cây mẫu có 10 nút kể cả gốc cho 5 từ tổng 17 ký tự nhờ dùng chung tiền tố.",
      "frames": [
       {
        "caption": "Ba từ bắt đầu h dùng chung cạnh h, hai từ bắt đầu t dùng chung cạnh t.",
        "edges": [
         [
          "goc",
          "h"
         ],
         [
          "goc",
          "t"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình A — Gốc trống, hai nhánh h và t",
        "nodes": [
         {
          "id": "goc",
          "label": "(gốc)",
          "w": 90,
          "x": 310,
          "y": 45
         },
         {
          "id": "h",
          "label": "h",
          "w": 70,
          "x": 170,
          "y": 140
         },
         {
          "id": "t",
          "label": "t",
          "w": 70,
          "x": 450,
          "y": 140
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Đi h → o tới nút ho; đi t → i tới nút ti. Gợi ý là duyệt cây con dưới các nút này.",
        "edges": [
         [
          "goc",
          "h"
         ],
         [
          "goc",
          "t"
         ],
         [
          "h",
          "ho"
         ],
         [
          "t",
          "ti"
         ]
        ],
        "hi": [
         3,
         4
        ],
        "label": "Hình B — Nút tiền tố ho và ti",
        "nodes": [
         {
          "id": "goc",
          "label": "(gốc)",
          "w": 90,
          "x": 310,
          "y": 40
         },
         {
          "id": "h",
          "label": "h",
          "w": 70,
          "x": 170,
          "y": 125
         },
         {
          "id": "t",
          "label": "t",
          "w": 70,
          "x": 450,
          "y": 125
         },
         {
          "id": "ho",
          "label": "ho",
          "w": 80,
          "x": 170,
          "y": 215
         },
         {
          "id": "ti",
          "label": "ti",
          "w": 80,
          "x": 450,
          "y": 215
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "ho rẽ thành hoc, hop, hoa; dấu kết thúc từ nằm ở nút cuối mỗi từ.",
        "done": [
         1,
         2,
         3
        ],
        "edges": [
         [
          "ho",
          "hoc"
         ],
         [
          "ho",
          "hop"
         ],
         [
          "ho",
          "hoa"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình C — Ba từ dưới nút ho",
        "nodes": [
         {
          "id": "ho",
          "label": "ho",
          "w": 80,
          "x": 310,
          "y": 45
         },
         {
          "id": "hoc",
          "label": "hoc ✓",
          "w": 100,
          "x": 130,
          "y": 160
         },
         {
          "id": "hop",
          "label": "hop ✓",
          "w": 100,
          "x": 310,
          "y": 160
         },
         {
          "id": "hoa",
          "label": "hoa ✓",
          "w": 100,
          "x": 490,
          "y": 160
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "tin kết thúc tại nút tin nhưng cây còn đi tiếp h thành tinh; dấu kết thúc phân biệt từ thật với tiền tố.",
        "done": [
         1,
         2
        ],
        "edges": [
         [
          "ti",
          "tin"
         ],
         [
          "tin",
          "tinh"
         ]
        ],
        "label": "Hình Z — Nhánh ti: tin là tiền tố của tinh",
        "nodes": [
         {
          "id": "ti",
          "label": "ti",
          "w": 80,
          "x": 310,
          "y": 45
         },
         {
          "id": "tin",
          "label": "tin ✓",
          "w": 100,
          "x": 310,
          "y": 150
         },
         {
          "id": "tinh",
          "label": "tinh ✓",
          "w": 110,
          "x": 310,
          "y": 255
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       }
      ],
      "input": "tu = [hoc, hop, hoa, tin, tinh]",
      "output": "Gợi ý 'ho': ['hoa', 'hoc', 'hop']\nGợi ý 'ti': ['tin', 'tinh']\nSố nút: 10",
      "problem": "Dựng Trie cho năm từ hoc, hop, hoa, tin, tinh. Gợi ý các từ bắt đầu bằng ho và bằng ti, đếm số nút của cây.",
      "proof": "Mỗi từ là một đường đi từ gốc theo các ký tự của nó, nút cuối mang dấu kết thúc. Mọi từ bắt đầu bằng ho nằm đúng trong cây con của nút ho và không từ nào ngoài cây con đó bắt đầu bằng ho, nên duyệt cây con cho đủ và đúng gợi ý: hoa, hoc, hop theo thứ tự chữ cái.",
      "pseudo": "THÊM từ: đi theo từng ký tự, thiếu nút thì tạo, cuối từ đánh dấu kết thúc\nGỢI Ý tiền tố: đi tới nút tiền tố, duyệt cây con thu thập từ có dấu kết thúc",
      "python": "goc = {}\nfor tu in [\"hoc\", \"hop\", \"hoa\", \"tin\", \"tinh\"]:\n    nut = goc\n    for c in tu:\n        nut = nut.setdefault(c, {})\n    nut[\"$\"] = True\ndef goi_y(tien_to):\n    nut = goc\n    for c in tien_to:\n        if c not in nut:\n            return []\n        nut = nut[c]\n    ket_qua = []\n    def duyet(nut, duong):\n        if \"$\" in nut:\n            ket_qua.append(duong)\n        for c in sorted(nut):\n            if c != \"$\":\n                duyet(nut[c], duong + c)\n    duyet(nut, tien_to)\n    return ket_qua\ndef dem_nut(nut):\n    return 1 + sum(dem_nut(con) for c, con in nut.items() if c != \"$\")\nprint(\"Gợi ý 'ho':\", goi_y(\"ho\"))\nprint(\"Gợi ý 'ti':\", goi_y(\"ti\"))\nprint(\"Số nút:\", dem_nut(goc))",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi nút là một tiền tố, mỗi cạnh là một ký tự. Gõ tới đâu đi theo cạnh tới đó, gợi ý là các từ trong cây con.]",
      "table": {
       "head": [
        "Thao tác",
        "Đường đi",
        "Kết quả"
       ],
       "rows": [
        [
         "Thêm hoc, hop, hoa",
         "h → o → c/p/a",
         "Dùng chung nút h, ho"
        ],
        [
         "Thêm tin, tinh",
         "t → i → n → (h)",
         "tin là tiền tố của tinh"
        ],
        [
         "Gợi ý ho",
         "Tới nút ho, duyệt cây con",
         "hoa, hoc, hop"
        ],
        [
         "Gợi ý ti",
         "Tới nút ti, duyệt cây con",
         "tin, tinh"
        ],
        [
         "Đếm nút",
         "Gốc + 9 nút ký tự",
         "10 nút"
        ]
       ]
      },
      "variant": "Thêm các từ có dấu tiếng Việt sau khi bỏ dấu, hoặc gợi ý theo tiền tố của tên học sinh trong lớp. So với chỉ mục 3.6 khi cần tìm chính xác một từ."
     },
     "scenario": "Ô tìm kiếm gợi ý từ khi em gõ ho: học, họp, hoa hiện ra ngay. Cấu trúc phía sau là Trie, cây tiền tố: gốc trống, mỗi cạnh là một ký tự, đi theo h rồi o tới nút tiền tố ho, mọi từ trong cây con dưới nút đó đều bắt đầu bằng ho. Các từ dùng chung tiền tố nên tiết kiệm bộ nhớ và gợi ý chỉ cần duyệt cây con của tiền tố đã gõ.",
     "slug": "cay-tien-to-trie",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Từ điển lồng nhau và duyệt đệ quy cây con là bài Python nâng cao đẹp của Bảng A."
      },
      {
       "bang": "D1",
       "why": "Gợi ý từ khi gõ trong trò chơi chữ Scratch dùng đúng ý tưởng tiền tố."
      }
     ],
     "title": "Trie — cây tiền tố gợi ý từ"
    }
   ],
   "slug": "tim-kiem",
   "status": "sau",
   "tag": "Tìm đúng thứ, nhanh nhất có thể"
  },
  {
   "color": "#7c3aed",
   "desc": "Đệ quy, khung gọi, tháp Hà Nội, Fibonacci, chia để trị, quay lui, hoán vị, tám quân hậu, fractal và lũy thừa nhanh: thuật toán tự gọi chính mình trên bài toán nhỏ hơn.",
   "id": 4,
   "name": "Đệ quy & chia để trị",
   "nodes": [
    {
     "code": "4.1",
     "exercises": [
      {
       "hint": "Bốn bạn có 4! = 24 cách; chồng lời gọi sâu nhất gồm 5 lời gọi từ n = 4 tới n = 0.",
       "level": "Dễ",
       "task": "Lần theo từng lời gọi của giai_thua(4) như bảng bài mẫu: ghi chồng lời gọi đi xuống và kết quả trả về ở từng tầng."
      },
      {
       "hint": "tong(n) = n + tong(n − 1); tong(10) gọi xuống tới tong(0) nên có 11 lời gọi và 10 phép cộng.",
       "level": "Trung bình",
       "task": "Viết hàm đệ quy tong(n) tính 1 + 2 + ... + n với trường hợp cơ sở tong(0) = 0. Kiểm tra tong(10) = 55 và đếm số lời gọi."
      },
      {
       "hint": "Hàm (1) gọi xuống n = −1, −2, ... không bao giờ chạm cơ sở. Hàm (2) đi xa dần khỏi cơ sở. Đệ quy đúng cần cả hai: cơ sở và thu nhỏ về phía cơ sở.",
       "level": "Nâng cao",
       "task": "Hai hàm sau đều hỏng: (1) giai_thua(n) trả về n × giai_thua(n − 1) mà không có trường hợp cơ sở; (2) trả về n × giai_thua(n + 1) với cơ sở n = 0. Giải thích mỗi hàm hỏng vì sao và sửa lại."
      },
      {
       "hint": "Cơ sở n = 0: 0 = 0. Giả sử đúng ở n − 1, cộng thêm n và rút gọn. Vòng lặp dùng một biến tổng, đệ quy giữ n tầng chờ trong chồng lời gọi.",
       "level": "Chuyên sâu",
       "task": "Chứng minh bằng quy nạp tong(n) = n × (n + 1) / 2, rồi so sánh đệ quy với vòng lặp tính tổng: số bước, bộ nhớ phụ (chồng lời gọi) và trường hợp nào nên chọn cách nào."
      }
     ],
     "goal": "Hiểu đệ quy gồm trường hợp cơ sở và bước đệ quy thu nhỏ bài toán; lần theo chồng lời gọi đi xuống rồi trả kết quả đi lên, và giải thích vì sao thiếu trường hợp cơ sở thì chương trình không dừng.",
     "grades": [
      5
     ],
     "links": [
      "1.5",
      "4.2",
      "4.3",
      "7.2"
     ],
     "misconception": {
      "right": "Mỗi lời gọi phải đưa bài toán nhỏ dần về trường hợp cơ sở (ở đây n giảm 1 mỗi lần, tới n = 0 thì trả về 1 ngay). Thiếu trường hợp cơ sở hoặc không thu nhỏ được thì lời gọi chồng chất vô hạn và chương trình không bao giờ kết thúc.",
      "wrong": "Đệ quy là hàm gọi chính nó mãi mãi, máy tự biết lúc nào phải dừng."
     },
     "model": "recursionBase",
     "predict": {
      "answer": 0,
      "explain": "Phép nhân 3 × giai_thua(2) chưa làm được vì chưa biết giai_thua(2). Máy gọi bài toán nhỏ hơn trước, ghi nhớ việc nhân còn đang chờ, và chỉ nhân khi kết quả trả về.",
      "options": [
       "Gọi giai_thua(2) và chờ kết quả của nó rồi mới nhân với 3",
       "Gọi giai_thua(4) để bài toán lớn dần lên",
       "Trả về ngay 6 vì 3 × 2 = 6"
      ],
      "q": "Hàm giai_thua(n): nếu n = 0 thì trả về 1, còn lại trả về n × giai_thua(n − 1). Khi tính giai_thua(3), điều gì xảy ra đầu tiên?"
     },
     "sample": {
      "formula": "giai_thua(0) = 1; giai_thua(n) = n × giai_thua(n − 1) với n ≥ 1. Vậy 5! = 5 × 4 × 3 × 2 × 1 × 1 = 120. Số lời gọi là 6 (n = 5, 4, 3, 2, 1, 0), số phép nhân là 5.",
      "frames": [
       {
        "activeEdges": [
         [
          "a",
          "b"
         ]
        ],
        "caption": "Chọn bạn đứng đầu có 5 cách; phần còn lại là bài toán 4 bạn. Phép nhân phải chờ kết quả của 4!.",
        "edges": [
         [
          "a",
          "b",
          "chờ"
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "5! = 5 × 4!",
         "4! chưa biết"
        ],
        "label": "Hình A — Bài toán gốc",
        "nodes": [
         {
          "id": "a",
          "label": "5! = 5 × 4!",
          "x": 290,
          "y": 55
         },
         {
          "id": "b",
          "label": "4! chưa biết → gọi nhỏ hơn",
          "x": 290,
          "y": 165
         }
        ],
        "type": "flow",
        "viewBox": "0 0 580 220"
       },
       {
        "caption": "Sáu lời gọi chồng lên nhau. Tới n = 0, trường hợp cơ sở trả về 1 ngay, không gọi thêm nữa.",
        "hi": [
         5
        ],
        "items": [
         "giai_thua(5) chờ",
         "giai_thua(4) chờ",
         "giai_thua(3) chờ",
         "giai_thua(2) chờ",
         "giai_thua(1) chờ",
         "giai_thua(0) = 1"
        ],
        "label": "Hình B — Đi xuống tới cơ sở",
        "type": "stack"
       },
       {
        "caption": "Kết quả trả ngược lên từng tầng: mỗi tầng làm nốt phép nhân đang chờ của mình.",
        "hi": [
         4
        ],
        "items": [
         "1! = 1 × 1 = 1",
         "2! = 2 × 1 = 2",
         "3! = 3 × 2 = 6",
         "4! = 4 × 6 = 24",
         "5! chờ 24"
        ],
        "label": "Hình C — Trả kết quả đi lên",
        "type": "stack"
       },
       {
        "activeEdges": [
         [
          "a",
          "b"
         ]
        ],
        "caption": "Tầng ngoài cùng nhân xong: 120 cách xếp hàng. Tổng cộng 6 lời gọi và 5 phép nhân.",
        "edges": [
         [
          "a",
          "b",
          "trả lên"
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "5! = 5 × 24 = 120"
        ],
        "label": "Hình Z — Kết quả",
        "nodes": [
         {
          "id": "a",
          "label": "4! = 24",
          "x": 290,
          "y": 50
         },
         {
          "id": "b",
          "label": "5! = 5 × 24 = 120",
          "x": 290,
          "y": 160
         }
        ],
        "type": "flow",
        "viewBox": "0 0 580 215"
       }
      ],
      "input": "n = 5",
      "output": "120",
      "problem": "Năm bạn xếp thành một hàng chụp ảnh. Dùng đệ quy tính số cách xếp hàng, tức 5! = 5 × 4 × 3 × 2 × 1, và in kết quả.",
      "proof": "Đếm cách xếp: vị trí đầu có 5 lựa chọn, bốn vị trí còn lại có 4! cách, nên 5! = 5 × 4!. Lặp lại lập luận, mỗi lần bài toán nhỏ đi một bạn. Trường hợp cơ sở 0! = 1 vì xếp hàng rỗng có đúng một cách (không xếp ai). Mỗi lời gọi giảm n đi 1 nên sau đúng 5 bước phải tới n = 0: chương trình chắc chắn dừng, và các phép nhân chờ được thực hiện ngược lên cho đúng tích 5 × 4 × 3 × 2 × 1 = 120.",
      "pseudo": "HÀM giai_thua(n):\n    NẾU n = 0 THÌ TRẢ VỀ 1\n    TRẢ VỀ n × giai_thua(n − 1)\nIN giai_thua(5)",
      "python": "def giai_thua(n):\n    if n == 0:\n        return 1\n    return n * giai_thua(n - 1)\n\nprint(giai_thua(5))",
      "scratch": "Tạo khối lệnh [giai_thua] với đầu vào (n) và danh sách [cho]: nếu <(n) = (0)> thì đặt [ket_qua] thành (1); nếu không thì thêm (n) vào danh sách [cho], gọi khối giai_thua với (n − 1), rồi đặt [ket_qua] thành ((phần tử cuối của [cho]) * (ket_qua)) và xóa phần tử cuối. Chương trình chính gọi giai_thua với (5) rồi nói (ket_qua). (Scratch không trả về giá trị trực tiếp và biến dùng chung cho mọi lời gọi, nên danh sách [cho] đóng vai chồng lời gọi để nhớ phép nhân đang chờ của từng tầng.)",
      "table": {
       "head": [
        "Lời gọi",
        "Việc làm",
        "Kết quả khi trả về"
       ],
       "rows": [
        [
         "giai_thua(5)",
         "Gọi giai_thua(4), chờ nhân 5",
         "5 × 24 = 120"
        ],
        [
         "giai_thua(4)",
         "Gọi giai_thua(3), chờ nhân 4",
         "4 × 6 = 24"
        ],
        [
         "giai_thua(3)",
         "Gọi giai_thua(2), chờ nhân 3",
         "3 × 2 = 6"
        ],
        [
         "giai_thua(2)",
         "Gọi giai_thua(1), chờ nhân 2",
         "2 × 1 = 2"
        ],
        [
         "giai_thua(1)",
         "Gọi giai_thua(0), chờ nhân 1",
         "1 × 1 = 1"
        ],
        [
         "giai_thua(0)",
         "Trường hợp cơ sở, không gọi thêm",
         "1"
        ]
       ]
      },
      "variant": "Sáu bạn xếp hàng: 6! = 6 × 5! = 6 × 120 = 720 cách, chỉ thêm một lời gọi và một phép nhân. Đổi bài toán: tổng 1 + 2 + ... + n cũng đệ quy được, tong(0) = 0 và tong(n) = n + tong(n − 1)."
     },
     "scenario": "Năm bạn xếp thành một hàng chụp ảnh. Chọn bạn đứng đầu có 5 cách, bốn bạn còn lại xếp hàng theo mọi cách của chính bài toán 4 bạn. Bài toán 5 bạn chứa bài toán 4 bạn giống hệt nhưng nhỏ hơn — đó là đệ quy.",
     "slug": "de-quy",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A hay gặp bài toán con giống hệt bài toán gốc nhưng nhỏ hơn; nhận ra cấu trúc đó giúp viết lời giải gọn bằng đệ quy hoặc vòng lặp tương đương."
      },
      {
       "bang": "M1",
       "why": "Định nghĩa truy hồi và chứng minh bằng quy nạp (đúng ở n = 0, đúng ở n − 1 thì đúng ở n) là tư duy toán – logic của bảng M1."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, khối lệnh tự tạo có thể gọi chính nó để vẽ cây, bông tuyết và hình lặp lại nhỏ dần trong trò chơi."
      }
     ],
     "title": "Đệ quy là gì — bài toán tự gọi chính mình nhỏ hơn"
    },
    {
     "code": "4.2",
     "exercises": [
      {
       "hint": "Đĩa lớn nhất chuyển ở nước giữa: nước thứ 4 trong 7 nước.",
       "level": "Dễ",
       "task": "Chuyển tháp 3 đĩa từ A sang C bằng tay hoặc trên mô hình, ghi lại 7 nước đi và kiểm tra đĩa 3 chuyển ở nước thứ mấy."
      },
      {
       "hint": "2^6 − 1 = 63 nước. Đếm bằng biến dem như bài mẫu nhưng bỏ lệnh in từng nước.",
       "level": "Trung bình",
       "task": "Dự đoán số nước cho tháp 6 đĩa bằng công thức 2^n − 1, rồi sửa chương trình bài mẫu thành chỉ đếm (không in từng nước) để kiểm chứng."
      },
      {
       "hint": "Trước khi đĩa 4 chuyển, tháp 3 đĩa phải gom ở một cọc: ít nhất 7 nước. Sau khi đĩa 4 tới đích cũng cần ít nhất 7 nước nữa, cộng 1 nước của đĩa 4.",
       "level": "Nâng cao",
       "task": "Chứng minh không có cách chuyển tháp 4 đĩa nào ít hơn 15 nước, dùng lập luận về vị trí ba đĩa nhỏ ngay trước và ngay sau khi đĩa 4 chuyển."
      },
      {
       "hint": "Quy nạp: 2(2^(n−1) − 1) + 1 = 2^n − 1. Tháp 64 đĩa cần khoảng 584 tỉ năm, hơn 100 lần tuổi Trái Đất.",
       "level": "Chuyên sâu",
       "task": "Chứng minh bằng quy nạp T(n) = 2^n − 1 với mọi n, rồi tính thời gian chuyển tháp 64 đĩa nếu mỗi giây chuyển một nước và so sánh với tuổi của Trái Đất (khoảng 4,5 tỉ năm)."
      }
     ],
     "goal": "Dùng chiến lược đệ quy ba bước để chuyển tháp đĩa đúng luật, lập công thức truy hồi số nước đi T(n) = 2T(n − 1) + 1 và chứng minh không thể ít hơn 2^n − 1 nước.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.1",
      "4.3",
      "1.3"
     ],
     "misconception": {
      "right": "Đĩa lớn nhất chuyển đúng một lần ở giữa quá trình. Trước đó phải chuyển tháp 3 đĩa sang cọc phụ (7 nước), sau đó chuyển tháp 3 đĩa lên trên nó (7 nước nữa): tổng 15 nước, tức 2^4 − 1 chứ không phải 2 × 4.",
      "wrong": "Bốn đĩa thì cần khoảng 8 nước, cứ chuyển đĩa lớn nhất trước rồi xếp các đĩa nhỏ theo sau."
     },
     "model": "hanoi",
     "predict": {
      "answer": 0,
      "explain": "Đĩa lớn nhất chỉ chuyển được khi không có đĩa nào đè lên nó (cọc A trống phía trên) và cọc đích C không có đĩa nhỏ nào chờ sẵn, vì đĩa lớn không đặt lên đĩa nhỏ được. Vậy ba đĩa nhỏ bắt buộc gom ở cọc B.",
      "options": [
       "Gom thành tháp ở cọc B, cọc còn lại",
       "Gom thành tháp ở cọc C để chờ sẵn",
       "Vẫn nằm trên đĩa lớn nhất ở cọc A"
      ],
      "q": "Tháp 4 đĩa ở cọc A, cần chuyển sang cọc C. Ngày trước khi chuyển đĩa lớn nhất từ A sang C, ba đĩa nhỏ phải ở đâu?"
     },
     "sample": {
      "formula": "Gọi T(n) là số nước ít nhất cho tháp n đĩa: T(0) = 0 và T(n) = 2T(n − 1) + 1 (chuyển tháp n − 1 đĩa sang cọc phụ, chuyển đĩa lớn nhất, chuyển tháp n − 1 đĩa lên trên). Vậy T(4) = 2 × 7 + 1 = 15 = 2^4 − 1.",
      "frames": [
       {
        "caption": "Bốn đĩa xếp ở cọc A, đĩa lớn nhất ở dưới cùng (ghi từ đáy lên đỉnh).",
        "hi": [
         0
        ],
        "items": [
         "A: 4-3-2-1",
         "B: trống",
         "C: trống"
        ],
        "label": "Hình A — Tháp ban đầu",
        "pegs": [
         [
          4,
          3,
          2,
          1
         ],
         [],
         []
        ],
        "type": "hanoi"
       },
       {
        "caption": "Tháp 3 đĩa nhỏ đã gom sang cọc B bằng đúng bài toán 3 đĩa (7 nước). Đĩa 4 lộ ra, cọc C trống.",
        "hi": [
         1
        ],
        "items": [
         "A: 4",
         "B: 3-2-1",
         "C: trống"
        ],
        "label": "Hình B — Sau 7 nước",
        "pegs": [
         [
          4
         ],
         [
          3,
          2,
          1
         ],
         []
        ],
        "type": "hanoi"
       },
       {
        "caption": "Đĩa lớn nhất chuyển từ A sang C — lần chuyển duy nhất của nó, nằm đúng giữa 15 nước.",
        "hi": [
         2
        ],
        "items": [
         "A: trống",
         "B: 3-2-1",
         "C: 4"
        ],
        "label": "Hình C — Nước thứ 8",
        "pegs": [
         [],
         [
          3,
          2,
          1
         ],
         [
          4
         ]
        ],
        "type": "hanoi"
       },
       {
        "caption": "Chuyển tháp 3 đĩa từ B lên trên đĩa 4 thêm 7 nước nữa. Tổng 7 + 1 + 7 = 15 nước.",
        "hi": [
         2
        ],
        "items": [
         "A: trống",
         "B: trống",
         "C: 4-3-2-1"
        ],
        "label": "Hình Z — Tháp hoàn thành",
        "pegs": [
         [],
         [],
         [
          4,
          3,
          2,
          1
         ]
        ],
        "type": "hanoi"
       }
      ],
      "input": "n = 4 đĩa, từ cọc A sang cọc C, cọc phụ B",
      "output": "Chuyển đĩa 1: A → B\nChuyển đĩa 2: A → C\nChuyển đĩa 1: B → C\nChuyển đĩa 3: A → B\nChuyển đĩa 1: C → A\nChuyển đĩa 2: C → B\nChuyển đĩa 1: A → B\nChuyển đĩa 4: A → C\nChuyển đĩa 1: B → C\nChuyển đĩa 2: B → A\nChuyển đĩa 1: C → A\nChuyển đĩa 3: B → C\nChuyển đĩa 1: A → B\nChuyển đĩa 2: A → C\nChuyển đĩa 1: B → C\nTổng số lần chuyển: 15",
      "problem": "Tháp gồm 4 đĩa (đĩa 1 nhỏ nhất, đĩa 4 lớn nhất) ở cọc A. Chuyển cả tháp sang cọc C, dùng cọc B làm trung gian, mỗi nước chuyển một đĩa trên cùng và không đặt đĩa lớn lên đĩa nhỏ. In từng nước đi và tổng số nước.",
      "proof": "Chiến lược đệ quy chuyển được tháp trong 2T(n − 1) + 1 nước và không vi phạm luật vì đĩa lớn nhất luôn nằm dưới cùng. Không thể ít hơn: đĩa lớn nhất phải chuyển ít nhất một lần; ngay trước lần chuyển đầu tiên của nó, tháp n − 1 đĩa nhỏ phải gom ở một cọc duy nhất (cọc không phải nguồn cũng không phải đích), việc đó cần ít nhất T(n − 1) nước; sau lần chuyển cuối cùng của đĩa lớn nhất cũng cần ít nhất T(n − 1) nước để xếp tháp nhỏ lên trên. Vậy mọi cách đều cần ít nhất 2T(n − 1) + 1 nước, và quy nạp cho T(n) = 2^n − 1.",
      "pseudo": "HÀM thap(n, tu, den, qua):\n    NẾU n = 0 THÌ DỪNG\n    thap(n − 1, tu, qua, den)\n    IN \"Chuyển đĩa\", n, \":\", tu, \"→\", den\n    thap(n − 1, qua, den, tu)\nthap(4, \"A\", \"C\", \"B\")",
      "python": "dem = 0\n\ndef thap(n, tu, den, qua):\n    global dem\n    if n == 0:\n        return\n    thap(n - 1, tu, qua, den)\n    dem += 1\n    print(f\"Chuyển đĩa {n}: {tu} → {den}\")\n    thap(n - 1, qua, den, tu)\n\nthap(4, \"A\", \"C\", \"B\")\nprint(f\"Tổng số lần chuyển: {dem}\")",
      "scratch": "Tạo khối lệnh [thap] với bốn đầu vào (n) (tu) (den) (qua): nếu <(n) > (0)> thì gọi thap với (n − 1) (tu) (qua) (den); thêm dòng (kết hợp (Chuyển đĩa ) (n) (kết hợp (: ) (tu) ( → ) (den))) vào danh sách [nuoc_di]; gọi thap với (n − 1) (qua) (den) (tu). Chương trình chính xóa danh sách [nuoc_di], gọi thap với (4) (A) (C) (B), rồi nói (độ dài của [nuoc_di]). Khối tự gọi chính nó hai lần với vai trò các cọc hoán đổi cho nhau.",
      "table": {
       "head": [
        "Số đĩa n",
        "T(n − 1)",
        "Công thức T(n) = 2T(n − 1) + 1",
        "T(n) = 2^n − 1"
       ],
       "rows": [
        [
         "1",
         "0",
         "2 × 0 + 1",
         "1"
        ],
        [
         "2",
         "1",
         "2 × 1 + 1",
         "3"
        ],
        [
         "3",
         "3",
         "2 × 3 + 1",
         "7"
        ],
        [
         "4",
         "7",
         "2 × 7 + 1",
         "15"
        ]
       ]
      },
      "variant": "Thêm một đĩa: tháp 5 đĩa cần 2 × 15 + 1 = 31 nước, tháp 10 đĩa cần 1 023 nước. Truyền thuyết tháp 64 đĩa cần 2^64 − 1 = 18 446 744 073 709 551 615 nước; chuyển một nước mỗi giây cũng mất khoảng 584 tỉ năm."
     },
     "scenario": "Trò chơi Tháp Hà Nội có ba cọc và các đĩa kích thước khác nhau xếp thành tháp. Mỗi nước chỉ chuyển một đĩa trên cùng, và không bao giờ đặt đĩa lớn lên đĩa nhỏ. Muốn đưa cả tháp sang cọc khác, em buộc phải giải bài toán tháp nhỏ hơn hai lần.",
     "slug": "thap-ha-noi",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Mô phỏng quá trình chuyển đĩa và đếm số nước theo quy luật truy hồi là dạng bài đọc đề, lập công thức và kiểm chứng bằng chương trình của bảng A."
      },
      {
       "bang": "M1",
       "why": "Chứng minh T(n) = 2^n − 1 bằng quy nạp và lập luận tối ưu (không thể ít nước hơn) là tư duy chứng minh của bảng M1."
      },
      {
       "bang": "D1",
       "why": "Tháp Hà Nội là trò chơi Scratch kinh điển: nhân vật đĩa chỉ được đặt lên đĩa lớn hơn, luật chơi chính là điều kiện kiểm tra trong khối lệnh."
      }
     ],
     "title": "Tháp Hà Nội — chuyển tháp bằng bài toán nhỏ hơn"
    },
    {
     "code": "4.3",
     "exercises": [
      {
       "hint": "F(11) = 55 + 34 = 89 và F(12) = 89 + 55 = 144.",
       "level": "Dễ",
       "task": "Viết tiếp dãy Fibonacci tới F(12) và ghi rõ mỗi số là tổng của hai số nào."
      },
      {
       "hint": "Vòng lặp cộng 14 lần cho F(2) tới F(15), kết quả 610. Đệ quy ngây thơ cộng 986 lần vì tính lại.",
       "level": "Trung bình",
       "task": "Viết chương trình tính F(15) bằng vòng lặp giữ hai số gần nhất, đếm số phép cộng và so sánh với đệ quy ngây thơ (986 phép cộng)."
      },
      {
       "hint": "F(13) = 233 nên C(12) = 2 × 233 − 1 = 465 lời gọi.",
       "level": "Nâng cao",
       "task": "Trong cây lời gọi fib(10), F(5) bị tính 8 lần và F(2) bị tính 34 lần. Dự đoán số lời gọi của fib(12) bằng công thức C(n) = 2 × F(n + 1) − 1 rồi kiểm chứng bằng chương trình đếm."
      },
      {
       "hint": "Cơ sở n = 0, 1 đúng. Bước quy nạp dùng C(n) = 1 + C(n − 1) + C(n − 2) và F(n + 1) = F(n) + F(n − 1).",
       "level": "Chuyên sâu",
       "task": "Chứng minh bằng quy nạp số lời gọi của đệ quy ngây thơ là C(n) = 2 × F(n + 1) − 1, và giải thích vì sao số lời gọi tăng gần gấp đôi mỗi khi n tăng 2."
      }
     ],
     "goal": "Nắm định nghĩa truy hồi của dãy Fibonacci, tính số hạng bằng đệ quy, và phát hiện đệ quy ngây thơ tính lại cùng một bài toán con rất nhiều lần.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.1",
      "4.6",
      "1.3"
     ],
     "misconception": {
      "right": "Code ngắn nhưng cây lời gọi phình to: tính F(10) theo đệ quy ngây thơ cần tới 177 lời gọi và 88 phép cộng, vì F(5) bị tính lại 8 lần, F(2) bị tính lại 34 lần. Ngắn về dòng lệnh không có nghĩa ít việc.",
      "wrong": "Code đệ quy Fibonacci rất ngắn nên chắc chắn chạy nhanh."
     },
     "model": "fibonacci",
     "predict": {
      "answer": 2,
      "explain": "Số tiếp theo bằng tổng hai số trước: 5 + 8 = 13. Dãy không cộng một hằng số cố định như 2, 3, 5 mà cộng hai số hạng liền trước.",
      "options": [
       "10",
       "11",
       "13"
      ],
      "q": "Dãy Fibonacci bắt đầu 0, 1, 1, 2, 3, 5, 8. Số tiếp theo là bao nhiêu?"
     },
     "sample": {
      "formula": "F(0) = 0, F(1) = 1, F(n) = F(n − 1) + F(n − 2). Vậy F(10) = 34 + 21 = 55. Số lời gọi C(n) thỏa C(0) = C(1) = 1 và C(n) = 1 + C(n − 1) + C(n − 2), cho C(10) = 177 = 2 × F(11) − 1; số phép cộng là 88.",
      "frames": [
       {
        "caption": "F(0) tới F(5): 0, 1, 1, 2, 3, 5. Mỗi cột bằng tổng hai cột ngay trước nó.",
        "hi": [
         5
        ],
        "items": [
         0,
         1,
         1,
         2,
         3,
         5
        ],
        "label": "Hình A — Sáu số đầu",
        "labels": [
         "F0",
         "F1",
         "F2",
         "F3",
         "F4",
         "F5"
        ],
        "type": "bars"
       },
       {
        "caption": "F(6) = 3 + 5 = 8 và F(7) = 5 + 8 = 13. Cột sau cao dần nhanh hơn cột trước.",
        "hi": [
         6,
         7
        ],
        "items": [
         0,
         1,
         1,
         2,
         3,
         5,
         8,
         13
        ],
        "label": "Hình B — Cộng tiếp",
        "labels": [
         "F0",
         "F1",
         "F2",
         "F3",
         "F4",
         "F5",
         "F6",
         "F7"
        ],
        "type": "bars"
       },
       {
        "caption": "F(8) = 8 + 13 = 21 và F(9) = 13 + 21 = 34, hai số cần để tính F(10).",
        "hi": [
         8,
         9
        ],
        "items": [
         0,
         1,
         1,
         2,
         3,
         5,
         8,
         13,
         21,
         34
        ],
        "label": "Hình C — Gần đích",
        "labels": [
         "F0",
         "F1",
         "F2",
         "F3",
         "F4",
         "F5",
         "F6",
         "F7",
         "F8",
         "F9"
        ],
        "type": "bars"
       },
       {
        "caption": "F(10) = F(9) + F(8) = 34 + 21 = 55. Nhưng đệ quy ngây thơ đã gọi hàm 177 lần để ra kết quả này.",
        "hi": [
         10
        ],
        "items": [
         0,
         1,
         1,
         2,
         3,
         5,
         8,
         13,
         21,
         34,
         55
        ],
        "label": "Hình Z — F(10)",
        "labels": [
         "F0",
         "F1",
         "F2",
         "F3",
         "F4",
         "F5",
         "F6",
         "F7",
         "F8",
         "F9",
         "F10"
        ],
        "type": "bars"
       }
      ],
      "input": "n = 10",
      "output": "F(10) = 55\nSố lời gọi: 177\nSố phép cộng: 88",
      "problem": "Dãy Fibonacci định nghĩa F(0) = 0, F(1) = 1 và F(n) = F(n − 1) + F(n − 2) với n ≥ 2. Dùng đệ quy tính F(10), in kết quả kèm số lời gọi và số phép cộng đã dùng.",
      "proof": "Bảng giá trị cộng trực tiếp cho F(10) = 55. Vì sao 177 lời gọi: fib(10) gọi fib(9) và fib(8); fib(9) lại gọi fib(8) một lần nữa, nên cùng một bài toán con xuất hiện ở nhiều nhánh của cây lời gọi. Đếm theo công thức C(n) = 1 + C(n − 1) + C(n − 2) từ C(0) = C(1) = 1 cho C(2) = 3, C(3) = 5, C(4) = 9, ..., C(10) = 177. Riêng F(5) bị tính 8 lần và F(2) bị tính 34 lần trong cây đó — lãng phí này là lí do cần nút 4.6.",
      "pseudo": "HÀM fib(n):\n    NẾU n < 2 THÌ TRẢ VỀ n\n    TRẢ VỀ fib(n − 1) + fib(n − 2)\nIN fib(10)",
      "python": "loi_goi = 0\nphep_cong = 0\n\ndef fib(n):\n    global loi_goi, phep_cong\n    loi_goi += 1\n    if n < 2:\n        return n\n    phep_cong += 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(f\"F(10) = {fib(10)}\")\nprint(f\"Số lời gọi: {loi_goi}\")\nprint(f\"Số phép cộng: {phep_cong}\")",
      "scratch": "Scratch không trả về giá trị trực tiếp nên tính bằng danh sách: xóa danh sách [F], thêm (0) rồi thêm (1); lặp lại (9) lần: thêm ((phần tử cuối của [F]) + (phần tử áp cuối của [F])) vào [F]. Sau vòng lặp, phần tử thứ 11 của [F] là F(10) = 55 (danh sách Scratch đánh số từ 1, phần tử thứ k + 1 chứa F(k)). Cách này chỉ cần 9 phép cộng vì mỗi số tính đúng một lần.",
      "table": {
       "head": [
        "n",
        "F(n)",
        "Cách tính"
       ],
       "rows": [
        [
         "0",
         "0",
         "Định nghĩa"
        ],
        [
         "1",
         "1",
         "Định nghĩa"
        ],
        [
         "2",
         "1",
         "1 + 0"
        ],
        [
         "3",
         "2",
         "1 + 1"
        ],
        [
         "4",
         "3",
         "2 + 1"
        ],
        [
         "5",
         "5",
         "3 + 2"
        ],
        [
         "6",
         "8",
         "5 + 3"
        ],
        [
         "7",
         "13",
         "8 + 5"
        ],
        [
         "8",
         "21",
         "13 + 8"
        ],
        [
         "9",
         "34",
         "21 + 13"
        ],
        [
         "10",
         "55",
         "34 + 21"
        ]
       ]
      },
      "variant": "F(11) = 55 + 34 = 89 nhưng đệ quy ngây thơ cần 287 lời gọi; F(20) = 6 765 cần tới 21 891 lời gọi. Đổi bối cảnh: số cách leo cầu thang n bậc (mỗi bước 1 hoặc 2 bậc) bằng F(n + 1), vì bậc cuối đến từ bậc n − 1 hoặc n − 2."
     },
     "scenario": "Dãy số 0, 1, 1, 2, 3, 5, 8, 13, ... xuất hiện khi đếm cách leo cầu thang bước 1 hoặc 2 bậc, trong vòng xoắn hạt hoa hướng dương và vỏ ốc. Quy luật chỉ một câu: mỗi số bằng tổng hai số đứng ngay trước nó.",
     "slug": "fibonacci",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bài bảng A thường yêu cầu tính số hạng của dãy có quy luật truy hồi và đếm số bước; Fibonacci là mẫu chuẩn để luyện cả hai."
      },
      {
       "bang": "M1",
       "why": "Nhận ra quy luật dãy số, lập công thức truy hồi và đếm số lời gọi theo công thức là tư duy toán – logic của bảng M1."
      }
     ],
     "title": "Dãy Fibonacci — mỗi số là tổng hai số trước"
    },
    {
     "code": "4.4",
     "exercises": [
      {
       "hint": "Ghép tầng 1: 9 thắng 4, 7 thắng 1. Chung kết 9 thắng 7. Tổng 3 lần so sánh, 2 tầng chia.",
       "level": "Dễ",
       "task": "Tìm số lớn nhất của [4, 9, 1, 7] bằng chia để trị: vẽ các nhóm khi chia và các cặp khi ghép, đếm số lần so sánh."
      },
      {
       "hint": "Các số chẵn là 8, 12, 10, 2 nên đáp án là 4. Phép ghép là cộng, khác phép so sánh ở bài mẫu.",
       "level": "Trung bình",
       "task": "Đếm số chẵn trong [3, 8, 5, 12, 7, 10, 2, 9] bằng chia để trị: nhóm một số trả về 1 nếu chẵn, 0 nếu lẻ; ghép hai nửa bằng phép cộng. Viết chương trình kiểm chứng."
      },
      {
       "hint": "Lợi ở độ sâu 3 tầng và hai nửa làm song song được. Giảm tổng số việc khi phép ghép rẻ và bài toán con nhỏ đi nhanh, như tìm kiếm nhị phân bỏ hẳn một nửa mỗi bước.",
       "level": "Nâng cao",
       "task": "Quét thẳng tìm số lớn nhất của 8 số cũng cần 7 lần so sánh. Vậy chia để trị lợi ở điểm nào trong bài này, và khi nào chia để trị thật sự giảm tổng số việc? Cho ví dụ từ sắp xếp trộn hoặc tìm kiếm nhị phân."
      },
      {
       "hint": "16 → 8 → 4 → 2 → 1 → 0 cho 5 lần bình phương, cộng 1 phép nhân ở n = 1 thành 6 phép nhân. Gọi hai lần sẽ tính lại cùng một nửa, mất hết lợi thế.",
       "level": "Chuyên sâu",
       "task": "Tính 2^16 bằng chia để trị: mu(x, n) gọi mu(x, n/2) một lần rồi bình phương kết quả (n chẵn). Đếm số phép nhân và so sánh với nhân thẳng 15 phép nhân, rồi giải thích vì sao không gọi mu(x, n/2) hai lần."
      }
     ],
     "goal": "Nắm ba pha chia – trị – ghép của chia để trị, đếm số lần so sánh và số tầng chia, và hiểu chia để trị không phải lúc nào cũng giảm tổng số việc.",
     "grades": [
      5
     ],
     "links": [
      "2.4",
      "3.2",
      "4.1",
      "2.6"
     ],
     "misconception": {
      "right": "Tìm số lớn nhất bằng chia để trị vẫn cần đúng 7 lần so sánh cho 8 số, bằng cách quét thẳng: mỗi số trừ số lớn nhất phải thua ít nhất một lần so sánh. Lợi thế ở đây là độ sâu chỉ 3 tầng (hai nửa làm song song được) và cấu trúc dùng lại cho sắp xếp trộn, tìm kiếm nhị phân — không phải lúc nào cũng ít tổng số việc hơn.",
      "wrong": "Chia để trị luôn ít việc hơn mọi cách làm thẳng, vì bài toán đã được chia nhỏ."
     },
     "model": "divideConquer",
     "predict": {
      "answer": 1,
      "explain": "Mỗi tầng chia giảm kích thước nhóm đi một nửa: 8 xuống 4 (tầng 1), 4 xuống 2 (tầng 2), 2 xuống 1 (tầng 3). Số tầng là log2(8) = 3, tăng rất chậm khi dữ liệu lớn lên.",
      "options": [
       "2 tầng",
       "3 tầng",
       "8 tầng"
      ],
      "q": "Dãy 8 số chia đôi liên tục: 8 → 4 → 2 → 1 phần tử. Cần bao nhiêu tầng chia để mỗi nhóm chỉ còn một phần tử?"
     },
     "sample": {
      "formula": "Số lần so sánh S(n) thỏa S(1) = 0 và S(n) = 2S(n/2) + 1, nên S(8) = 7 = 8 − 1. Số tầng chia là log2(8) = 3: kích thước nhóm đi 8 → 4 → 2 → 1.",
      "frames": [
       {
        "caption": "Tám số chưa biết số nào lớn nhất. Chia dãy thành hai nửa [7, 2, 9, 4] và [8, 3, 6, 5].",
        "hi": [
         2
        ],
        "items": [
         "7",
         "2",
         "9",
         "4",
         "8",
         "3",
         "6",
         "5"
        ],
        "label": "Hình A — Dãy ban đầu",
        "type": "array"
       },
       {
        "caption": "Sau hai tầng chia có bốn nhóm hai số; chia một tầng nữa mỗi nhóm còn một số, tự nó là số lớn nhất của nhóm.",
        "groupLabels": [
         "nhóm 1",
         "nhóm 2",
         "nhóm 3",
         "nhóm 4"
        ],
        "groups": [
         [
          7,
          2
         ],
         [
          9,
          4
         ],
         [
          8,
          3
         ],
         [
          6,
          5
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "[7, 2]",
         "[9, 4]",
         "[8, 3]",
         "[6, 5]"
        ],
        "label": "Hình B — Chia tới nhóm một số",
        "type": "groups"
       },
       {
        "caption": "So sánh từng cặp: 7 thắng 2, 9 thắng 4, 8 thắng 3, 6 thắng 5. Bốn lần so sánh, bốn số thắng đi tiếp.",
        "groupLabels": [
         "thắng cặp 1",
         "thắng cặp 2",
         "thắng cặp 3",
         "thắng cặp 4"
        ],
        "groups": [
         [
          7
         ],
         [
          9
         ],
         [
          8
         ],
         [
          6
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "7",
         "9",
         "8",
         "6"
        ],
        "label": "Hình C — Ghép từng cặp",
        "type": "groups"
       },
       {
        "activeEdges": [
         [
          "9",
          "7"
         ],
         [
          "7",
          "92"
         ]
        ],
        "caption": "Ghép tiếp: 9 thắng 8 và 7 thắng 6 (2 lần so sánh), rồi 9 thắng 7 (1 lần). Tổng 4 + 2 + 1 = 7 lần so sánh.",
        "edges": [
         [
          "9",
          "7"
         ],
         [
          "9",
          "8"
         ],
         [
          "7",
          "92"
         ],
         [
          "7",
          "4"
         ],
         [
          "8",
          "82"
         ],
         [
          "8",
          "6"
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "9 thắng 8",
         "9 thắng 7",
         "Số lớn nhất: 9"
        ],
        "label": "Hình Z — Chung kết",
        "nodes": [
         {
          "id": "9",
          "label": "9 lớn nhất",
          "w": 130,
          "x": 310,
          "y": 45
         },
         {
          "id": "7",
          "label": "7",
          "w": 80,
          "x": 170,
          "y": 140
         },
         {
          "id": "8",
          "label": "8",
          "w": 80,
          "x": 450,
          "y": 140
         },
         {
          "id": "92",
          "label": "9",
          "w": 70,
          "x": 95,
          "y": 240
         },
         {
          "id": "4",
          "label": "4",
          "w": 70,
          "x": 245,
          "y": 240
         },
         {
          "id": "82",
          "label": "8",
          "w": 70,
          "x": 380,
          "y": 240
         },
         {
          "id": "6",
          "label": "6",
          "w": 70,
          "x": 520,
          "y": 240
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 300"
       }
      ],
      "input": "dãy = [7, 2, 9, 4, 8, 3, 6, 5]",
      "output": "Số lớn nhất: 9\nSố lần so sánh: 7\nSố tầng chia: 3",
      "problem": "Cho dãy [7, 2, 9, 4, 8, 3, 6, 5]. Tìm số lớn nhất bằng chia để trị: chia đôi dãy tới khi mỗi nhóm một số, rồi ghép bằng cách so sánh hai số thắng của hai nửa. In số lớn nhất, số lần so sánh và số tầng chia.",
      "proof": "Số lớn nhất của cả dãy phải là số lớn nhất của nửa trái hoặc nửa phải, nên chỉ cần so sánh hai số thắng của hai nửa — đệ quy đúng vì nhóm một số tự nó là đáp án. Về số lần so sánh: mỗi lần so sánh loại đúng một ứng viên thua, muốn còn lại một số thắng phải loại 7 số còn lại nên cần ít nhất 7 lần so sánh; thuật toán dùng đúng 7 lần nên tối ưu về số lần so sánh. Độ sâu đệ quy chỉ 3 tầng vì mỗi tầng kích thước giảm một nửa.",
      "pseudo": "HÀM tim_max(day):\n    NẾU dày chỉ có 1 số THÌ TRẢ VỀ số đó\n    giua ← độ dài dày / 2\n    trai ← tim_max(nửa trái của day)\n    phai ← tim_max(nửa phải của day)\n    TRẢ VỀ số lớn hơn trong trai và phai",
      "python": "so_sanh = 0\n\ndef tim_max(day):\n    global so_sanh\n    if len(day) == 1:\n        return day[0]\n    giua = len(day) // 2\n    trai = tim_max(day[:giua])\n    phai = tim_max(day[giua:])\n    so_sanh += 1\n    return trai if trai > phai else phai\n\nday = [7, 2, 9, 4, 8, 3, 6, 5]\nprint(f\"Số lớn nhất: {tim_max(day)}\")\nprint(f\"Số lần so sánh: {so_sanh}\")\nprint(\"Số tầng chia: 3\")",
      "scratch": "Scratch không trả về giá trị trực tiếp nên ghép theo tầng bằng danh sách: chép dãy vào danh sách [vong]; lặp lại cho tới khi [vong] còn 1 phần tử: tạo danh sách [thang] rỗng, xét từng cặp kề nhau trong [vong] và thêm số lớn hơn của cặp vào [thang], rồi chép [thang] trở lại [vong]. Với 8 số cần 3 vòng ghép và 7 lần so sánh, phần tử cuối cùng là 9.",
      "table": {
       "head": [
        "Tầng ghép",
        "Các cặp so sánh",
        "Số lần so sánh",
        "Lũy kế"
       ],
       "rows": [
        [
         "1",
         "7–2, 9–4, 8–3, 6–5",
         "4",
         "4"
        ],
        [
         "2",
         "9–8, 7–6",
         "2",
         "6"
        ],
        [
         "3",
         "9–7",
         "1",
         "7"
        ]
       ]
      },
      "variant": "Dãy 16 số: cần 15 lần so sánh và 4 tầng chia, chỉ thêm một tầng khi dữ liệu gấp đôi. Đổi phép ghép: đếm số chẵn thì ghép bằng phép cộng hai nửa, tìm số nhỏ nhất thì so sánh ngược lại — khung chia để trị giữ nguyên."
     },
     "scenario": "Tìm bạn cao nhất lớp: chia lớp thành hai nửa, mỗi nửa tìm bạn cao nhất của mình, rồi hai bạn thắng mỗi nửa đấu với nhau. Mỗi nửa lại chia đôi tiếp tới khi còn một bạn. Bài toán lớn được giải bằng các bài toán con giống hệt nhưng nhỏ hơn, rồi ghép đáp án lại.",
     "slug": "chia-de-tri",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Chia dãy thành hai nửa xử lí riêng rồi ghép kết quả xuất hiện trong bài sắp xếp, tìm kiếm và đếm của bảng A; đếm số lần so sánh giúp chọn cách làm."
      },
      {
       "bang": "M1",
       "why": "Số tầng log2(n), lập luận mỗi phần tử thua đúng một lần và chứng minh tối thiểu n − 1 lần so sánh là tư duy toán – logic của bảng M1."
      }
     ],
     "title": "Chia để trị — chia đôi, giải hai nửa, ghép đáp án"
    },
    {
     "code": "4.5",
     "exercises": [
      {
       "hint": "Các cột 2, 4, 1, 3 đều khác nhau. Kiểm tra từng cặp: hiệu cột không bằng hiệu hàng, ví dụ hàng 1 cột 2 và hàng 2 cột 4 lệch cột 2, lệch hàng 1.",
       "level": "Dễ",
       "task": "Kiểm tra lời giải [2, 4, 1, 3] trên bàn cờ vẽ tay: chỉ ra vì sao không hai hậu nào cùng cột hoặc cùng đường chéo."
      },
      {
       "hint": "Mỗi vị trí có 2 lựa chọn, cây sâu 3 tầng cho 2^3 = 8 dãy, từ 000 tới 111.",
       "level": "Trung bình",
       "task": "Dùng quay lui sinh mọi dãy nhị phân độ dài 3 (mỗi vị trí chọn 0 hoặc 1). Vẽ cây lựa chọn và đếm số dãy thu được."
      },
      {
       "hint": "Chỉ có một tập: 3 + 5 + 7 = 15. Nhánh chứa 9 và 7 có tổng 16 bị cắt ngay, không cần xét thêm số nào.",
       "level": "Nâng cao",
       "task": "Từ các số [3, 5, 7, 9] chọn một tập con có tổng đúng 15. Dùng cây quay lui chọn/không chọn từng số, cắt nhánh khi tổng đã vượt 15, và tìm mọi tập thỏa mãn."
      },
      {
       "hint": "Kết quả đúng: 10 lời giải, thử 220 ô, đặt hậu 53 lần. Cột xung đột bị loại tại hàng của nó, toàn bộ cây con phía dưới không bao giờ được sinh ra.",
       "level": "Chuyên sâu",
       "task": "Sửa chương trình bài mẫu cho bàn cờ 5 × 5: đếm số lời giải, số ô đã thử và số lần đặt hậu, rồi giải thích vì sao cắt nhánh xung đột sớm làm cây tìm kiếm nhỏ hơn hẳn liệt kê 5^5 = 3 125 tổ hợp."
      }
     ],
     "goal": "Tìm mọi lời giải bằng cách thử từng lựa chọn có hệ thống, cắt bỏ nhánh vi phạm điều kiện ngay khi phát hiện, và gỡ lựa chọn để khôi phục trạng thái khi gặp ngõ cụt.",
     "grades": [
      5
     ],
     "links": [
      "4.1",
      "5.6",
      "1.2"
     ],
     "misconception": {
      "right": "Quay lui thử theo thứ tự cố định và ghi nhớ đã thử tới đâu: mỗi ngõ cụt chỉ loại bỏ lựa chọn vừa dẫn tới nó. Nhánh vi phạm điều kiện bị cắt ngay, nên máy không phải xét các hàng phía dưới của nhánh đó nữa.",
      "wrong": "Quay lui là thử ngẫu nhiên, và gặp ngõ cụt nghĩa là bài toán không có lời giải."
     },
     "model": "backtracking",
     "predict": {
      "answer": 0,
      "explain": "Ngõ cụt ở hàng 3 chỉ chứng tỏ lựa chọn hàng 2 cột 3 là sai, không phải cả bài toán vô nghiệm. Quay lui gỡ lựa chọn gần nhất, thử cột tiếp theo của hàng 2 và tiếp tục tìm.",
      "options": [
       "Gỡ hậu ở hàng 2, thử cột 4 cho hàng 2 rồi đi tiếp",
       "Kết luận bài toán không có lời giải",
       "Bỏ qua hàng 3, đặt hậu ở hàng 4 trước"
      ],
      "q": "Bàn cờ 4 × 4, đã đặt hậu ở hàng 1 cột 1 và hàng 2 cột 3. Hàng 3 mọi cột đều bị hai hậu trên ăn. Thuật toán quay lui làm gì tiếp theo?"
     },
     "sample": {
      "formula": "Không có công thức đóng cho số lời giải; chi phí nằm ở cây tìm kiếm. Liệt kê mọi cách chọn cột cho 4 hàng có 4^4 = 256 tổ hợp, nhưng quay lui chỉ thử 60 ô và đặt hậu 16 lần vì cột xung đột bị loại ngay khi thử, không xét tiếp các hàng dưới của nhánh đó.",
      "frames": [
       {
        "caption": "Bốn hàng, mỗi hàng đặt đúng một hậu. Thử cột từ trái sang phải ở từng hàng.",
        "hi": [
         0
        ],
        "items": [
         "· · · ·",
         "· · · ·",
         "· · · ·",
         "· · · ·"
        ],
        "label": "Hình A — Bàn cờ trống",
        "rows": [
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "board"
       },
       {
        "caption": "Hậu ở hàng 1 cột 1 và hàng 2 cột 3 khiến mọi ô hàng 3 đều bị ăn. Gỡ hậu hàng 2, thử cột 4.",
        "hi": [
         2
        ],
        "items": [
         "♛ · · ·",
         "· · ♛ ·",
         "· · · ·",
         "· · · ·"
        ],
        "label": "Hình B — Ngõ cụt đầu tiên",
        "rows": [
         [
          "♛",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "♛",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "board"
       },
       {
        "caption": "Sau nhiều lần lùi và thử lại, lời giải đầu tiên là cột [2, 4, 1, 3] theo từng hàng.",
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "· ♛ · ·",
         "· · · ♛",
         "♛ · · ·",
         "· · ♛ ·"
        ],
        "label": "Hình C — Lời giải đầu tiên",
        "rows": [
         [
          "·",
          "♛",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "♛"
         ],
         [
          "♛",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "♛",
          "·"
         ]
        ],
        "type": "board"
       },
       {
        "caption": "Tìm hết cây lựa chọn được đúng 2 lời giải, đối xứng gương của nhau. Tổng cộng thử 60 ô, đặt hậu 16 lần, gặp 4 ngõ cụt.",
        "extra": "Lời giải 1: [2, 4, 1, 3] · Lời giải 2 gương: [3, 1, 4, 2] · Tổng 2 lời giải",
        "hi": [
         2
        ],
        "items": [
         "[2, 4, 1, 3]",
         "[3, 1, 4, 2]",
         "2 lời giải"
        ],
        "label": "Hình Z — Mọi lời giải",
        "rows": [
         [
          "·",
          "♛",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "♛"
         ],
         [
          "♛",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "♛",
          "·"
         ]
        ],
        "type": "board"
       }
      ],
      "input": "bàn cờ 4 × 4, đặt hậu lần lượt từ hàng 1 tới hàng 4, thử cột từ trái sang phải",
      "output": "[2, 4, 1, 3]\n[3, 1, 4, 2]\nSố ô đã thử: 60\nSố lần đặt hậu: 16\nSố ngõ cụt: 4",
      "problem": "Đặt 4 quân hậu lên bàn cờ 4 × 4, mỗi hàng một hậu, sao cho không hai hậu nào cùng cột hoặc cùng đường chéo. Tìm mọi lời giải bằng quay lui, in cột của hậu ở từng hàng cùng số ô đã thử, số lần đặt hậu và số ngõ cụt.",
      "proof": "Mọi lời giải đều đặt ở mỗi hàng một cột không xung đột với các hàng trên, và thuật toán thử mọi cột như vậy ở từng hàng nên không bỏ sót lời giải nào. Ngược lại, một cột đã xung đột với hậu phía trên không thể thuộc bất kì lời giải nào, nên cắt nhánh đó là an toàn. Hai lời giải tìm được kiểm tra trực tiếp: [2, 4, 1, 3] và [3, 1, 4, 2] đều khác cột từng đôi và không cặp nào cách nhau đúng khoảng hàng trên đường chéo.",
      "pseudo": "HÀM dat_hau(hang):\n    NẾU hang > 4 THÌ ghi lại lời giải; DỪNG\n    LẶP cột từ 1 tới 4:\n        NẾU cột không xung đột với các hậu đã đặt THÌ\n            đặt hậu ở (hang, cột)\n            dat_hau(hang + 1)\n            gỡ hậu ở (hang, cột)   ← quay lui",
      "python": "N = 4\ncột = [-1] * N\no_da_thu = 0\nlan_dat = 0\nngo_cut = 0\n\ndef an_toan(hang, c):\n    for h in range(hang):\n        if cột[h] == c or abs(cột[h] - c) == hang - h:\n            return False\n    return True\n\ndef dat_hau(hang):\n    global o_da_thu, lan_dat, ngo_cut\n    if hang == N:\n        print([c + 1 for c in cột])\n        return\n    dat_duoc = False\n    for c in range(N):\n        o_da_thu += 1\n        if an_toan(hang, c):\n            dat_duoc = True\n            lan_dat += 1\n            cột[hang] = c\n            dat_hau(hang + 1)\n            cột[hang] = -1\n    if not dat_duoc:\n        ngo_cut += 1\n\ndat_hau(0)\nprint(f\"Số ô đã thử: {o_da_thu}\")\nprint(f\"Số lần đặt hậu: {lan_dat}\")\nprint(f\"Số ngõ cụt: {ngo_cut}\")",
      "scratch": "Dùng danh sách [cột] gồm 4 phần tử, phần tử thứ h là cột của hậu ở hàng h (0 nghĩa là chưa đặt). Tạo khối [dat_hau] với đầu vào (hang): nếu <(hang) > (4)> thì thêm bản sao của [cột] vào danh sách lời giải; nếu không, lặp cột c từ 1 tới 4, kiểm tra xung đột bằng vòng lặp qua các hàng trên, nếu an toàn thì đặt phần tử (hang) của [cột] thành (c), gọi dat_hau với (hang + 1), rồi đặt phần tử (hang) trở lại (0) để quay lui.",
      "table": {
       "head": [
        "Chỉ số",
        "Giá trị",
        "Ý nghĩa"
       ],
       "rows": [
        [
         "Ô đã thử",
         "60",
         "Mỗi lần xét một cột ở một hàng, kể cả cột bị loại vì xung đột"
        ],
        [
         "Lần đặt hậu",
         "16",
         "Cột không xung đột được đặt thử rồi gỡ ra khi quay lui"
        ],
        [
         "Ngõ cụt",
         "4",
         "Hàng mà mọi cột đều bị các hậu phía trên ăn"
        ],
        [
         "Lời giải",
         "2",
         "[2, 4, 1, 3] và [3, 1, 4, 2]"
        ],
        [
         "Tổ hợp liệt kê mù",
         "256",
         "4^4 cách chọn cột nếu không cắt nhánh xung đột"
        ]
       ]
      },
      "variant": "Bàn cờ 5 × 5 có 10 lời giải, quay lui thử 220 ô và đặt hậu 53 lần. Bàn cờ 8 × 8 có 92 lời giải — vẫn tìm hết được bằng máy, trong khi liệt kê mù 8^8 = 16 777 216 tổ hợp rồi kiểm tra từng tổ hợp thì chậm hơn nhiều."
     },
     "scenario": "Xếp các quân hậu trên bàn cờ sao cho không hậu nào ăn được hậu nào, hoặc tìm đường ra mê cung: em thử một lựa chọn, đi tiếp; gặp ngõ cụt thì lùi lại ngã rẽ gần nhất và thử lựa chọn khác. Quay lui là cách máy tính thử mọi khả năng mà không bỏ sót và không thử lại vô ích.",
     "slug": "quay-lui",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bài bảng A dạng tìm mọi cấu hình thỏa điều kiện (chọn số, xếp hàng, chia nhóm) giải bằng thử có hệ thống và cắt nhánh sai sớm."
      },
      {
       "bang": "M1",
       "why": "Đếm số cấu hình, loại trừ trường hợp xung đột và chứng minh không bỏ sót lời giải là tư duy tổ hợp của bảng M1."
      },
      {
       "bang": "D1",
       "why": "Nhân vật Scratch đi mê cung thử một lối, gặp tường thì quay lại ngã rẽ và thử lối khác — đúng cơ chế quay lui trong trò chơi."
      }
     ],
     "title": "Quay lui — thử, gặp ngõ cụt thì lùi lại đổi lựa chọn"
    },
    {
     "code": "4.6",
     "exercises": [
      {
       "hint": "Sổ cuối cùng: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — 13 giá trị, 11 phép cộng mới.",
       "level": "Dễ",
       "task": "Điền sổ ghi nhớ từ F(0) tới F(12) bằng tay, đánh dấu mỗi giá trị được tính mới đúng một lần."
      },
      {
       "hint": "Dùng từ điển so = {0: 0, 1: 1} và biến đếm tăng ở đầu hàm, kể cả khi tra sổ.",
       "level": "Trung bình",
       "task": "Viết chương trình fib_memo đếm lời gọi cho n = 25 và kiểm chứng kết quả 75 025 với 49 lời gọi như bảng bài mẫu."
      },
      {
       "hint": "Lời gọi tra sổ vẫn là một lời gọi: fib_memo(5) gọi fib_memo(4) và fib_memo(3) đã có trong sổ. Tổng cộng 9 = 2 × 5 − 1 lời gọi.",
       "level": "Nâng cao",
       "task": "Vì sao số lời gọi có ghi nhớ là 2n − 1 chứ không phải n + 1, dù chỉ có n + 1 giá trị khác nhau? Lần theo fib_memo(5) và đếm từng lời gọi."
      },
      {
       "hint": "Cả hai đều O(n) phép cộng; vòng lặp chỉ giữ 2 số, sổ giữ n + 1 số nhưng trả lời được mọi F(k) đã tính. Ghi nhớ gây hại khi kết quả lưu không bao giờ dùng lại hoặc dữ liệu thay đổi làm sổ cũ sai.",
       "level": "Chuyên sâu",
       "task": "So sánh memoization (đệ quy từ trên xuống kèm sổ) với vòng lặp giữ hai số gần nhất (từ dưới lên): thời gian, bộ nhớ và trường hợp nào mỗi cách thắng. Nêu một tình huống ghi nhớ gây hại."
      }
     ],
     "goal": "Dùng sổ ghi nhớ (cache) để mỗi bài toán con chỉ tính một lần, đếm số lời gọi trước và sau khi ghi nhớ, và hiểu đánh đổi bộ nhớ lấy thời gian.",
     "grades": [
      5
     ],
     "links": [
      "4.3",
      "3.3",
      "6.5",
      "7.6"
     ],
     "misconception": {
      "right": "Công thức giữ nguyên, kết quả giữ nguyên; chỉ khác là mỗi F(k) tính đúng một lần rồi lưu lại. Sổ chứa 21 giá trị cho F(20), đổi bộ nhớ đó lấy việc giảm từ 21 891 lời gọi xuống 39 lời gọi. Lưu những thứ không bao giờ dùng lại chỉ tốn bộ nhớ.",
      "wrong": "Ghi nhớ làm thay đổi công thức Fibonacci, và lưu càng nhiều càng nhanh vô hạn."
     },
     "model": "memoization",
     "predict": {
      "answer": 0,
      "explain": "F(20) = F(19) + F(18) và cả hai số đã nằm trong sổ, nên chỉ cần một phép cộng mới. Mọi giá trị nhỏ hơn đã tính xong từ trước và không tính lại.",
      "options": [
       "1 phép cộng: 2 584 + 4 181",
       "18 phép cộng, tính lại từ F(2)",
       "Không cần phép cộng nào"
      ],
      "q": "Sổ ghi nhớ đã có F(18) = 2 584 và F(19) = 4 181. Tính F(20) cần thêm bao nhiêu phép cộng mới?"
     },
     "sample": {
      "formula": "Có ghi nhớ, mỗi F(k) với k = 2..20 tính đúng một lần: 19 phép cộng mới, sổ chứa 21 giá trị F(0)..F(20). Số lời gọi kể cả lần tra sổ là 2n − 1 = 39 với n = 20, so với 21 891 lời gọi của đệ quy ngây thơ.",
      "frames": [
       {
        "caption": "Đệ quy thường tính lại các bài toán con ở mọi nhánh: 21 891 lời gọi cho một kết quả duy nhất.",
        "edges": [
         [
          "20",
          "19"
         ],
         [
          "20",
          "18"
         ],
         [
          "19",
          "18b"
         ],
         [
          "19",
          "17"
         ]
        ],
        "hi": [
         3
        ],
        "items": [
         "F(20) cần F(19) + F(18)",
         "chưa giá trị nào được lưu"
        ],
        "label": "Hình A — Chưa có sổ",
        "nodes": [
         {
          "id": "20",
          "label": "F(20)",
          "w": 100,
          "x": 310,
          "y": 45
         },
         {
          "id": "19",
          "label": "F(19)",
          "w": 100,
          "x": 180,
          "y": 145
         },
         {
          "id": "18",
          "label": "F(18)",
          "w": 100,
          "x": 440,
          "y": 145
         },
         {
          "id": "18b",
          "label": "F(18) lại",
          "w": 110,
          "x": 95,
          "y": 245
         },
         {
          "id": "17",
          "label": "F(17)",
          "w": 100,
          "x": 265,
          "y": 245
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 300"
       },
       {
        "caption": "Mỗi giá trị tính xong được ghi vào sổ. Cần lại F(10) thì tra sổ, không tính lại cây lời gọi của nó.",
        "head": [
         "Ô sổ",
         "Giá trị"
        ],
        "hi": [
         5
        ],
        "items": [
         "F(0) = 0",
         "F(1) = 1",
         "F(2) = 1",
         "F(3) = 2",
         "...",
         "F(10) = 55"
        ],
        "label": "Hình B — Sổ đầy dần",
        "rows": [
         [
          "F(0)",
          0
         ],
         [
          "F(1)",
          1
         ],
         [
          "F(2)",
          1
         ],
         [
          "F(3)",
          2
         ],
         [
          "…",
          "…"
         ],
         [
          "F(10)",
          55
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Khi sổ đã có F(18) và F(19), F(20) chỉ cần một phép cộng mới: 2 584 + 4 181 = 6 765.",
        "head": [
         "Ô sổ",
         "Giá trị"
        ],
        "hi": [
         2
        ],
        "items": [
         "F(18) = 2 584",
         "F(19) = 4 181",
         "F(20) = 6 765"
        ],
        "label": "Hình C — Hai số cuối trong sổ",
        "rows": [
         [
          "F(18)",
          "2 584"
         ],
         [
          "F(19)",
          "4 181"
         ],
         [
          "F(20)",
          "6 765"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Cùng một kết quả 6 765, nhưng số lời gọi giảm từ 21 891 xuống 39 nhờ lưu 21 giá trị trong sổ.",
        "hi": [
         1
        ],
        "items": [
         21891,
         39
        ],
        "label": "Hình Z — So sánh chi phí",
        "labels": [
         "đệ quy thường",
         "có ghi nhớ"
        ],
        "logScale": true,
        "type": "bars"
       }
      ],
      "input": "n = 20, F(0) = 0, F(1) = 1",
      "output": "F(20) = 6765\nĐệ quy thường: 21891 lời gọi\nCó ghi nhớ: 39 lời gọi",
      "problem": "Tính F(20) của dãy Fibonacci theo hai cách: đệ quy ngây thơ như nút 4.3 và đệ quy có sổ ghi nhớ. In kết quả cùng số lời gọi của mỗi cách.",
      "proof": "Khi fib_memo(k) được gọi lần đầu, nó tính F(k) từ hai giá trị nhỏ hơn rồi ghi vào sổ trước khi trả về; mọi lần gọi sau chỉ tra sổ nên giá trị trả về vẫn đúng theo định nghĩa Fibonacci. Các giá trị F(2) tới F(20) mỗi giá trị tính đúng một lần, tức 19 phép cộng. Số lời gọi: mỗi lần tính mới F(k) với k ≥ 3 gọi F(k − 1) (tính mới hoặc đang tính) và F(k − 2) (đã có trong sổ), cộng dồn cho 2n − 1 = 39 lời gọi ở n = 20, trong khi đệ quy ngây thơ cần 2 × F(21) − 1 = 21 891 lời gọi.",
      "pseudo": "so ← {0: 0, 1: 1}\nHÀM fib_memo(n):\n    NẾU n có trong so THÌ TRẢ VỀ so[n]\n    so[n] ← fib_memo(n − 1) + fib_memo(n − 2)\n    TRẢ VỀ so[n]\nIN fib_memo(20)",
      "python": "loi_goi_thuong = 0\n\ndef fib_thuong(n):\n    global loi_goi_thuong\n    loi_goi_thuong += 1\n    if n < 2:\n        return n\n    return fib_thuong(n - 1) + fib_thuong(n - 2)\n\nso = {0: 0, 1: 1}\nloi_goi_memo = 0\n\ndef fib_memo(n):\n    global loi_goi_memo\n    loi_goi_memo += 1\n    if n in so:\n        return so[n]\n    so[n] = fib_memo(n - 1) + fib_memo(n - 2)\n    return so[n]\n\nket_qua = fib_thuong(20)\nprint(f\"F(20) = {ket_qua}\")\nprint(f\"Đệ quy thường: {loi_goi_thuong} lời gọi\")\nfib_memo(20)\nprint(f\"Có ghi nhớ: {loi_goi_memo} lời gọi\")",
      "scratch": "Dùng danh sách [so] làm sổ ghi nhớ: khởi tạo [so] gồm (0), (1) rồi 19 phần tử (−1) nghĩa là chưa tính (phần tử thứ k + 1 giữ F(k) vì danh sách Scratch đánh số từ 1). Khối [fib_memo] với đầu vào (n): nếu phần tử (n + 1) của [so] khác (−1) thì đặt [ket_qua] thành phần tử đó; nếu không, gọi fib_memo với (n − 1) lưu vào biến tạm, gọi fib_memo với (n − 2), cộng hai kết quả, ghi vào phần tử (n + 1) của [so] rồi đặt [ket_qua] thành tổng.",
      "table": {
       "head": [
        "n",
        "F(n)",
        "Đệ quy thường: lời gọi",
        "Có ghi nhớ: lời gọi"
       ],
       "rows": [
        [
         "10",
         "55",
         "177",
         "19"
        ],
        [
         "15",
         "610",
         "1 973",
         "29"
        ],
        [
         "20",
         "6 765",
         "21 891",
         "39"
        ],
        [
         "25",
         "75 025",
         "242 785",
         "49"
        ]
       ]
      },
      "variant": "F(30) = 832 040: đệ quy thường cần 2 692 537 lời gọi, có ghi nhớ chỉ cần 59 lời gọi và sổ 31 giá trị. Cùng ý tưởng áp cho đếm cách leo cầu thang và nhiều bài quy hoạch động ở nút 6.5: bài toán con lặp lại thì ghi nhớ, bài toán con không bao giờ lặp lại thì sổ chỉ tốn bộ nhớ."
     },
     "scenario": "Tính Fibonacci bằng đệ quy ngây thơ giống như mỗi lần cần một kết quả cũ lại tính lại từ đầu. Nếu ghi mọi kết quả đã tính vào một cuốn sổ, lần sau chỉ việc tra sổ. Đổi một ít bộ nhớ để tiết kiệm rất nhiều thời gian — đó là memoization.",
     "slug": "ghi-nho-ket-qua",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Lưu kết quả đã tính vào danh sách để tra lại thay vì tính lại là kĩ thuật tăng tốc trực tiếp cho bài dãy số và đếm cách của bảng A."
      }
     ],
     "title": "Ghi nhớ kết quả (Memoization) — tính một lần, dùng lại nhiều lần"
    },
    {
     "code": "4.7",
     "exercises": [
      {
       "hint": "8 cách: (rỗng), tẩy, thước, thước–tẩy, bút, bút–tẩy, bút–thước, bút–thước–tẩy nếu đi nhánh không chọn trước như bài mẫu.",
       "level": "Dễ",
       "task": "Liệt kê bằng tay mọi cách chọn từ 3 món: bút, thước, tẩy, kể cả không chọn món nào. Đếm số cách và đối chiếu với 2^3."
      },
      {
       "hint": "Chỉ thay danh sách mon. Số cách là 2^5 = 32 dòng, cộng một dòng tổng số cách.",
       "level": "Trung bình",
       "task": "Sửa chương trình bài mẫu để liệt kê mọi cách chọn từ 5 món: bút, thước, tẩy, nhãn vở, hộp bút. Chương trình in bao nhiêu dòng cách chọn?"
      },
      {
       "hint": "Tại lá, chỉ in khi len(da_chon) == 2. Chọn món thứ nhất có 4 cách, món thứ hai có 3 cách, nhưng mỗi cặp bị đếm hai lần theo hai thứ tự nên 4 × 3 / 2 = 6.",
       "level": "Nâng cao",
       "task": "Sửa chương trình để chỉ in các cách chọn đúng 2 món trong 4 món của bài mẫu và đếm số cách đó. Giải thích vì sao đáp án là 6 chứ không phải 12."
      },
      {
       "hint": "2^20 ≈ 1,05 triệu cách, khoảng 1 giây. 2^30 ≈ 1,07 tỉ cách, khoảng 18 phút. 2^40 ≈ 1,1 nghìn tỉ cách, khoảng 12,7 ngày. Mỗi món thêm vào nhân đôi thời gian.",
       "level": "Chuyên sâu",
       "task": "Một máy in được 1 000 000 cách chọn mỗi giây. Ước lượng thời gian liệt kê mọi tập con của 20 món, 30 món và 40 món. Từ đó giải thích vì sao liệt kê toàn bộ chỉ hợp với tập nhỏ và quay lui cần cắt nhánh sớm."
      }
     ],
     "goal": "Liệt kê mọi tập con của một tập nhỏ bằng đệ quy rẽ hai nhánh chọn hoặc không chọn từng phần tử, đếm số tập con là 2^n và nhận ra tốc độ tăng gấp đôi khi thêm phần tử.",
     "grades": [
      5
     ],
     "links": [
      "4.1",
      "4.5",
      "1.2",
      "4.2"
     ],
     "misconception": {
      "right": "Một cách chọn chỉ quan tâm món nào có trong hộp, không quan tâm thứ tự bỏ vào, nên {bút, thước} và {thước, bút} là một. Cách không chọn món nào cũng là một tập con hợp lệ, gọi là tập rỗng. Nhờ vậy 4 món có đúng 2 × 2 × 2 × 2 = 16 cách.",
      "wrong": "Tập con {bút, thước} và {thước, bút} là hai cách chọn khác nhau, và cách không chọn món nào không được tính."
     },
     "model": "subsetRecursion",
     "predict": {
      "answer": 0,
      "explain": "Mỗi cách chọn cũ cho ra hai cách mới: giữ nguyên không lấy món thứ năm, hoặc thêm món thứ năm vào. Vậy số cách nhân đôi: 16 × 2 = 32, tức 2^5.",
      "options": [
       "32 cách, gấp đôi vì món mới có hai khả năng chọn hoặc không chọn",
       "18 cách, thêm 2 cách cho món mới",
       "20 cách, thêm 4 cách ghép món mới với từng món cũ"
      ],
      "q": "Với 4 món có 16 cách chọn. Thêm một món thứ năm vào hộp quà thì số cách chọn thành bao nhiêu?"
     },
     "sample": {
      "formula": "Mỗi món trong n món có 2 khả năng độc lập, nên số tập con là 2^n. Với n = 4: 2^4 = 16 cách. Cây đệ quy có 16 lá và 1 + 2 + 4 + 8 + 16 = 31 lời gọi. Thêm một món nhân đôi số cách: 2^10 = 1 024, 2^20 = 1 048 576.",
      "frames": [
       {
        "caption": "Xét món đầu tiên là bút: hoặc không chọn bút, hoặc chọn bút. Hai nhánh này chia toàn bộ các cách chọn thành hai nửa.",
        "hi": [
         0
        ],
        "items": [
         "bút",
         "thước",
         "tẩy",
         "nhãn vở"
        ],
        "label": "Hình A — Bốn món, mỗi món hai khả năng",
        "labels": [
         "món 1",
         "món 2",
         "món 3",
         "món 4"
        ],
        "type": "array"
       },
       {
        "caption": "Mỗi nhánh còn phải xét tiếp thước, tẩy, nhãn vở. Mỗi nhánh cho 2 × 2 × 2 = 8 cách, tổng cộng 16 cách.",
        "edges": [
         [
          "r",
          "a0",
          "không"
         ],
         [
          "r",
          "a1",
          "chọn"
         ]
        ],
        "hi": [
         1,
         2
        ],
        "items": [
         "không chọn bút",
         "chọn bút"
        ],
        "label": "Hình B — Hai nhánh tại món bút",
        "nodes": [
         {
          "id": "r",
          "label": "4 món",
          "w": 110,
          "x": 310,
          "y": 40
         },
         {
          "id": "a0",
          "label": "không bút",
          "w": 130,
          "x": 155,
          "y": 125
         },
         {
          "id": "a1",
          "label": "chọn bút",
          "w": 130,
          "x": 465,
          "y": 125
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 185"
       },
       {
        "caption": "Chỉ xét bút và thước đã có 4 cách: không chọn món nào, chỉ thước, chỉ bút, cả hai món. Thêm mỗi món, số cách lại nhân đôi.",
        "edges": [
         [
          "r",
          "a0",
          "không"
         ],
         [
          "r",
          "a1",
          "chọn"
         ],
         [
          "a0",
          "b00"
         ],
         [
          "a0",
          "b01"
         ],
         [
          "a1",
          "b10"
         ],
         [
          "a1",
          "b11"
         ]
        ],
        "hi": [
         6
        ],
        "items": [
         "(rỗng)",
         "thước",
         "bút",
         "bút, thước"
        ],
        "label": "Hình C — Bốn cách với hai món đầu",
        "nodes": [
         {
          "id": "r",
          "label": "4 món",
          "w": 110,
          "x": 310,
          "y": 40
         },
         {
          "id": "a0",
          "label": "không bút",
          "w": 130,
          "x": 155,
          "y": 125
         },
         {
          "id": "a1",
          "label": "chọn bút",
          "w": 130,
          "x": 465,
          "y": 125
         },
         {
          "id": "b00",
          "label": "{}",
          "w": 90,
          "x": 75,
          "y": 220
         },
         {
          "id": "b01",
          "label": "{thước}",
          "w": 110,
          "x": 235,
          "y": 220
         },
         {
          "id": "b10",
          "label": "{bút}",
          "w": 100,
          "x": 385,
          "y": 220
         },
         {
          "id": "b11",
          "label": "{bút, thước}",
          "w": 140,
          "x": 545,
          "y": 220
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 275"
       },
       {
        "caption": "Số cách chọn với 1, 2, 3, 4 món lần lượt là 2, 4, 8, 16. Cây đệ quy có 16 lá là 16 cách chọn và tổng cộng 31 lời gọi.",
        "hi": [
         3
        ],
        "items": [
         2,
         4,
         8,
         16
        ],
        "label": "Hình Z — Số cách nhân đôi theo số món",
        "labels": [
         "1 món",
         "2 món",
         "3 món",
         "4 món"
        ],
        "type": "bars"
       }
      ],
      "input": "mon = [\"bút\", \"thước\", \"tẩy\", \"nhãn vở\"]",
      "output": "(không chọn món nào)\nnhãn vở\ntẩy\ntẩy, nhãn vở\nthước\nthước, nhãn vở\nthước, tẩy\nthước, tẩy, nhãn vở\nbút\nbút, nhãn vở\nbút, tẩy\nbút, tẩy, nhãn vở\nbút, thước\nbút, thước, nhãn vở\nbút, thước, tẩy\nbút, thước, tẩy, nhãn vở\nTổng số cách: 16",
      "problem": "Có 4 món: bút, thước, tẩy, nhãn vở. Liệt kê mọi cách chọn một số món bất kì, kể cả không chọn món nào, bằng đệ quy chọn hoặc không chọn từng món, rồi in tổng số cách.",
      "proof": "Xét món đầu tiên: mọi tập con hoặc không chứa nó, hoặc chứa nó. Hai nhóm này không trùng nhau và phủ hết mọi tập con. Mỗi nhóm tương ứng với mọi tập con của n − 1 món còn lại, nên số tập con thỏa mãn: cách(n) = 2 × cách(n − 1), với cách(0) = 1 (chỉ có tập rỗng). Nhân đôi 4 lần từ 1 được 2, 4, 8, 16. Đệ quy trong chương trình đi đúng hai nhánh này tại mỗi món và in ra khi đã xét hết mọi món, nên in đủ 16 cách, không trùng, không thiếu.",
      "pseudo": "HÀM chon(i, da_chon):\n    NẾU i đã qua món cuối cùng THÌ:\n        IN da_chon; TRẢ VỀ\n    chon(i + 1, da_chon)              // không chọn món i\n    chon(i + 1, da_chon + [mon[i]])   // chọn món i\nchon(món đầu tiên, danh sách rỗng)",
      "python": "mon = [\"bút\", \"thước\", \"tẩy\", \"nhãn vở\"]\ndem = 0\n\ndef chon(i, da_chon):\n    global dem\n    if i == len(mon):\n        dem = dem + 1\n        if len(da_chon) == 0:\n            print(\"(không chọn món nào)\")\n        else:\n            print(\", \".join(da_chon))\n        return\n    chon(i + 1, da_chon)\n    chon(i + 1, da_chon + [mon[i]])\n\nchon(0, [])\nprint(\"Tổng số cách: \" + str(dem))",
      "scratch": "định nghĩa chon (i)\n  nếu <(i) > (độ dài của [món v])> thì\n    nói (danh sách [đã chọn v]) trong (1) giây\n  nếu không thì\n    chon ((i) + (1))\n    thêm (mục (i) của [món v]) vào [đã chọn v]\n    chon ((i) + (1))\n    xóa mục (độ dài của [đã chọn v]) của [đã chọn v]\nkhi bấm cờ xanh\nxóa tất cả khỏi [đã chọn v]\nchon (1)",
      "table": {
       "head": [
        "Số món n",
        "Số cách chọn 2^n",
        "Nhận xét"
       ],
       "rows": [
        [
         "0",
         "1",
         "Chỉ có cách không chọn món nào"
        ],
        [
         "1",
         "2",
         "Chọn hoặc không chọn món duy nhất"
        ],
        [
         "2",
         "4",
         "Nhân đôi so với 1 món"
        ],
        [
         "3",
         "8",
         "Nhân đôi so với 2 món"
        ],
        [
         "4",
         "16",
         "Bài mẫu: 16 cách, 31 lời gọi đệ quy"
        ],
        [
         "10",
         "1 024",
         "Đã hơn một nghìn cách"
        ],
        [
         "20",
         "1 048 576",
         "Hơn một triệu cách, liệt kê bắt đầu chậm"
        ]
       ]
      },
      "variant": "Nếu hộp quà phải chứa đúng 2 món trong 4 món, chỉ còn 6 cách: bút–thước, bút–tẩy, bút–nhãn vở, thước–tẩy, thước–nhãn vở, tẩy–nhãn vở. Thêm điều kiện như tổng giá không vượt ngân sách và cắt nhánh sớm khi vượt quá chính là quay lui ở nút 4.5."
     },
     "scenario": "Em chuẩn bị hộp quà với 4 món: bút, thước, tẩy, nhãn vở. Mỗi món có hai khả năng: bỏ vào hộp hoặc để lại. Liệt kê mọi cách chọn, kể cả cách không chọn món nào, bằng cách xét từng món một: tại mỗi món, chương trình rẽ hai nhánh, một nhánh không chọn và một nhánh chọn, rồi xét món tiếp theo.",
     "slug": "liet-ke-tap-con",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đệ quy rẽ hai nhánh chọn hoặc không chọn là khuôn liệt kê tổ hợp kinh điển trong Python: hàm tự gọi với vị trí tiếp theo và danh sách đã chọn."
      },
      {
       "bang": "M1",
       "why": "Đếm số tập con 2^n bằng nguyên lí nhân, phân biệt tập con với cách sắp thứ tự, và thấy 2^20 đã hơn một triệu là toán tổ hợp và tăng trưởng."
      },
      {
       "bang": "D1",
       "why": "Chọn hoặc không chọn từng món trang phục cho nhân vật Scratch sinh ra mọi bộ trang phục; mỗi món thêm vào nhân đôi số bộ, rất hợp để trình diễn cây lựa chọn."
      }
     ],
     "title": "Liệt kê tập con — chọn hoặc không chọn"
    },
    {
     "code": "4.8",
     "exercises": [
      {
       "hint": "Khung xếp 3, 2, 1, 0: độ sâu 4. Kết quả trả lên 1, 3, 6.",
       "level": "Dễ",
       "task": "Vẽ ngăn xếp khung gọi khi tính tổng đệ quy tong(3) = 3 + tong(2), tong(0) = 0, ghi độ sâu lớn nhất."
      },
      {
       "hint": "Độ sâu 7 khung (n = 6 xuống 0), kết quả 64.",
       "level": "Trung bình",
       "task": "Viết chương trình Python đệ quy tính lũy thừa 2^n và in độ sâu ngăn xếp lớn nhất với n = 6."
      },
      {
       "hint": "Giai thừa mỗi khung gọi đúng một khung con, tổng n khung. Fibonacci mỗi khung gọi hai khung con, tổng số khung bùng nổ theo cấp số nhân dù độ sâu chỉ O(n).",
       "level": "Nâng cao",
       "task": "Vì sao đệ quy Fibonacci ngây thơ 4.3 vừa chậm vừa tốn ngăn xếp, trong khi giai thừa chỉ tốn O(n)?"
      },
      {
       "hint": "Vòng lặp giữ một biến kết quả: O(1) bộ nhớ phụ. Đệ quy đáng dùng khi bài toán tự nhiên phân nhánh như cây, quay lui, chia để trị, nơi ngăn xếp thay cho cấu trúc dữ liệu tự quản lí.",
       "level": "Chuyên sâu",
       "task": "Thiết kế lại giai thừa bằng vòng lặp và so sánh bộ nhớ phụ, nêu khi nào đệ quy vẫn đáng dùng dù tốn ngăn xếp."
      }
     ],
     "goal": "Nhìn thấy mỗi lần gọi hàm đệ quy tạo một khung gọi riêng chứa biến cục bộ, xếp chồng lên ngăn xếp và tháo ra theo thứ tự ngược lại khi trả kết quả.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.1",
      "7.2",
      "4.3",
      "1.5"
     ],
     "misconception": {
      "right": "Mỗi khung gọi có bản sao n riêng: khung 4 vẫn nhớ n = 4 trong lúc khung 3, 2, 1, 0 chạy. Nhờ vậy khi kết quả trả lên, mỗi khung nhân đúng với n của mình.",
      "wrong": "Đệ quy dùng chung một biến n cho mọi lần gọi, n giảm dần rồi tăng lại."
     },
     "model": "callStack",
     "predict": {
      "answer": 0,
      "explain": "Khung gọi đầu tiên 4 nằm đáy, mỗi lần gọi sâu hơn xếp thêm một khung lên trên, khung 0 mới nhất ở đỉnh và cũng là khung trả kết quả đầu tiên.",
      "options": [
       "4, 3, 2, 1, 0 với 0 ở đỉnh",
       "0, 1, 2, 3, 4 với 4 ở đỉnh",
       "Chỉ một khung dùng chung cho mọi lần gọi"
      ],
      "q": "Đang tính giai_thua(4), ngăn xếp chứa các khung theo thứ tự nào từ đáy lên đỉnh?"
     },
     "sample": {
      "formula": "Đệ quy tuyến tính độ sâu n + 1 khung, mỗi khung tốn bộ nhớ hằng số: thời gian O(n), bộ nhớ ngăn xếp O(n). Vòng lặp tính giai thừa chỉ tốn O(1) bộ nhớ phụ.",
      "frames": [
       {
        "caption": "Khung đầu tiên nằm đáy ngăn xếp, việc dang dở: nhân kết quả con với 4.",
        "hi": [
         0
        ],
        "items": [
         "giai_thua(4): chờ × 4"
        ],
        "label": "Hình A — Khung giai_thua(4) chờ kết quả",
        "type": "stack"
       },
       {
        "caption": "Các khung 4, 3, 2, 1, 0 xếp chồng; khung 0 ở đỉnh trả 1 ngay vì là trường hợp cơ sở.",
        "hi": [
         4
        ],
        "items": [
         "giai_thua(4): chờ × 4",
         "giai_thua(3): chờ × 3",
         "giai_thua(2): chờ × 2",
         "giai_thua(1): chờ × 1",
         "giai_thua(0) = 1"
        ],
        "label": "Hình B — Ngăn xếp sâu nhất: 5 khung",
        "type": "stack"
       },
       {
        "caption": "Khung 1 nhận 1, tính 1 × 1 = 1; khung 2 tính 2 × 1 = 2; ngăn xếp tháo dần từ đỉnh.",
        "hi": [
         2
        ],
        "items": [
         "giai_thua(4): chờ × 4",
         "giai_thua(3): chờ × 3",
         "giai_thua(2) = 2"
        ],
        "label": "Hình C — Kết quả trả ngược lên",
        "type": "stack"
       },
       {
        "caption": "Khung 4 tính 4 × 6 = 24 và tháo ra. Độ sâu lớn nhất là 5 khung.",
        "done": [
         0
        ],
        "hi": [
         0
        ],
        "items": [
         "giai_thua(4) = 24"
        ],
        "label": "Hình Z — Khung cuối trả 24, ngăn xếp trống",
        "type": "stack"
       }
      ],
      "input": "giai_thua(4)",
      "output": "Độ sâu lớn nhất: 5 khung\nKết quả trả lên: 1, 2, 6, 24\n4! = 24",
      "problem": "Tính giai thừa 4 bằng đệ quy giai_thua(n) = n × giai_thua(n − 1), giai_thua(0) = 1. Ghi độ sâu ngăn xếp lớn nhất và thứ tự trả kết quả.",
      "proof": "Mỗi khung chờ đúng một kết quả con rồi nhân với n của mình: giai_thua(0) = 1, khung 1 cho 1, khung 2 cho 2, khung 3 cho 6, khung 4 cho 24. Thứ tự tháo ngăn xếp ngược thứ tự xếp nên kết quả trả lên đúng trình tự phụ thuộc.",
      "pseudo": "giai_thua(n):\n    NẾU n = 0: TRẢ 1\n    TRẢ n × giai_thua(n − 1)  (khung mới xếp lên ngăn xếp)",
      "python": "do_sau_lon_nhat = 0\ntra_len = []\ndef giai_thua(n, do_sau=1):\n    global do_sau_lon_nhat\n    do_sau_lon_nhat = max(do_sau_lon_nhat, do_sau)\n    if n == 0:\n        return 1\n    ket_qua = n * giai_thua(n - 1, do_sau + 1)\n    tra_len.append(ket_qua)\n    return ket_qua\nket_qua = giai_thua(4)\nprint(\"Độ sâu lớn nhất:\", do_sau_lon_nhat, \"khung\")\nprint(\"Kết quả trả lên:\", \", \".join(str(x) for x in tra_len))\nprint(\"4! =\", ket_qua)",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi lần gọi đệ quy xếp một khung mới lên ngăn xếp; khung trên cùng xong trước, kết quả trả ngược xuống.]",
      "table": {
       "head": [
        "Khung",
        "Chờ điều gì",
        "Kết quả khung trả",
        "Độ sâu khi khung chạy"
       ],
       "rows": [
        [
         "giai_thua(4)",
         "giai_thua(3)",
         "24",
         "1 → 5"
        ],
        [
         "giai_thua(3)",
         "giai_thua(2)",
         "6",
         "2 → 5"
        ],
        [
         "giai_thua(2)",
         "giai_thua(1)",
         "2",
         "3 → 5"
        ],
        [
         "giai_thua(1)",
         "giai_thua(0)",
         "1",
         "4 → 5"
        ],
        [
         "giai_thua(0)",
         "Trường hợp cơ sở",
         "1",
         "5"
        ]
       ]
      },
      "variant": "Thử giai_thua(1000) và quan sát lỗi tràn ngăn xếp của Python; viết lại bằng vòng lặp để thấy bộ nhớ phụ giảm về hằng số."
     },
     "scenario": "Tính giai thừa 4 bằng đệ quy: giai_thua(4) chờ giai_thua(3), hàm này chờ giai_thua(2), rồi giai_thua(1), cuối cùng giai_thua(0) trả 1 ngay. Bốn khung gọi xếp chồng trong bộ nhớ, mỗi khung nhớ n của riêng nó và việc còn dang dở là nhân với n. Kết quả trả ngược lên: 1, 2, 6, 24. Đệ quy quá sâu làm ngăn xếp tràn, đó là lí do chương trình báo lỗi recursion depth.",
     "slug": "khung-goi-de-quy",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Khung gọi, độ sâu đệ quy và lỗi tràn ngăn xếp là kiến thức Python Bảng A cần nắm chắc."
      },
      {
       "bang": "D1",
       "why": "Khối lệnh tự định nghĩa gọi lại chính nó trong Scratch cũng xếp khung như vậy."
      }
     ],
     "title": "Khung gọi và ngăn xếp đệ quy"
    },
    {
     "code": "4.9",
     "exercises": [
      {
       "hint": "Theo đệ quy đổi chỗ: 123, 132, 213, 231, 321, 312: đủ 6 = 3!.",
       "level": "Dễ",
       "task": "Liệt kê mọi hoán vị của [1, 2, 3] theo thứ tự đệ quy chọn đầu tiên tăng dần."
      },
      {
       "hint": "24 hoán vị = 4!. Dùng đệ quy đổi chỗ và hoàn tác như bài mẫu.",
       "level": "Trung bình",
       "task": "Viết chương trình Python sinh hoán vị của [\"x\", \"y\", \"z\", \"w\"] và đếm số hoán vị."
      },
      {
       "hint": "Không đổi lại, dãy bị xáo trộn trước lựa chọn tiếp theo nên các nhánh sau xét trên dữ liệu sai, sinh trùng và thiếu. Hoàn tác khôi phục trạng thái trước khi thử lựa chọn khác.",
       "level": "Nâng cao",
       "task": "Vì sao quên bước hoàn tác đổi chỗ làm thuật toán sinh thiếu hoặc trùng hoán vị? Cho ví dụ nhỏ."
      },
      {
       "hint": "8! = 40 320, thử hết trong 0,04 giây. Hoán vị thuần túy quá ít; mật khẩu cần độ dài và bảng ký tự lớn để không gian bùng nổ.",
       "level": "Chuyên sâu",
       "task": "Một mật khẩu là hoán vị của 8 ký tự khác nhau. Kẻ tấn công thử 1 triệu mật khẩu mỗi giây cần bao lâu thử hết, và kết luận gì về độ dài mật khẩu?"
      }
     ],
     "goal": "Liệt kê mọi thứ tự sắp xếp của các phần tử bằng đệ quy chọn phần tử cho vị trí tiếp theo, đếm được n! hoán vị và hiểu vì sao con số bùng nổ.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.7",
      "4.5",
      "4.1",
      "6.1"
     ],
     "misconception": {
      "right": "Tập con không quan tâm thứ tự nên 3 bạn có 2³ = 8 tập con; hoán vị quan tâm thứ tự nên có 3! = 6 thứ tự của đủ 3 bạn. ABC và ACB là hai hoán vị khác nhau nhưng cùng một tập con.",
      "wrong": "Hoán vị và tập con là một: chọn các bạn xếp hàng cũng như chọn nhóm bạn."
     },
     "model": "permutations",
     "predict": {
      "answer": 0,
      "explain": "4 cách chọn đầu hàng, 3 cách chọn thứ hai, 2 cách thứ ba, 1 cách cuối: 4 × 3 × 2 × 1 = 24 = 4!.",
      "options": [
       "24 thứ tự",
       "16 thứ tự",
       "12 thứ tự"
      ],
      "q": "Bốn bạn A, B, C, D xếp hàng có bao nhiêu thứ tự?"
     },
     "sample": {
      "formula": "Số hoán vị của n phần tử là n! = n × (n − 1) × ... × 1. Sinh đủ mọi hoán vị tốn O(n × n!) thời gian vì mỗi hoán vị dài n. Bài mẫu 6 hoán vị, 16 lần gọi hàm kể cả các nút trung gian.",
      "frames": [
       {
        "caption": "Vị trí đầu có thể là A, B hoặc C; mỗi lựa chọn mở một nhánh đệ quy.",
        "edges": [
         [
          "goc",
          "A"
         ],
         [
          "goc",
          "B"
         ],
         [
          "goc",
          "C"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình A — Chọn bạn đứng đầu: 3 cách",
        "nodes": [
         {
          "id": "goc",
          "label": "Chọn đầu",
          "w": 120,
          "x": 310,
          "y": 45
         },
         {
          "id": "A",
          "label": "A _ _",
          "w": 90,
          "x": 130,
          "y": 150
         },
         {
          "id": "B",
          "label": "B _ _",
          "w": 90,
          "x": 310,
          "y": 150
         },
         {
          "id": "C",
          "label": "C _ _",
          "w": 90,
          "x": 490,
          "y": 150
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Đầu là A thì hai bạn B, C xếp được BC hoặc CB: ABC và ACB.",
        "done": [
         3,
         4
        ],
        "edges": [
         [
          "A",
          "AB"
         ],
         [
          "A",
          "AC"
         ],
         [
          "AB",
          "ABC"
         ],
         [
          "AC",
          "ACB"
         ]
        ],
        "label": "Hình B — Nhánh A: hai thứ tự còn lại",
        "nodes": [
         {
          "id": "A",
          "label": "A _ _",
          "w": 90,
          "x": 310,
          "y": 45
         },
         {
          "id": "AB",
          "label": "A B _",
          "w": 90,
          "x": 180,
          "y": 150
         },
         {
          "id": "AC",
          "label": "A C _",
          "w": 90,
          "x": 440,
          "y": 150
         },
         {
          "id": "ABC",
          "label": "ABC",
          "w": 90,
          "x": 180,
          "y": 255
         },
         {
          "id": "ACB",
          "label": "ACB",
          "w": 90,
          "x": 440,
          "y": 255
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "1, 2, 6, 24, 120: thêm một phần tử nhân số hoán vị với n mới.",
        "hi": [
         2
        ],
        "items": [
         1,
         2,
         6,
         24,
         120
        ],
        "label": "Hình C — Số hoán vị bùng nổ theo n",
        "labels": [
         "1!",
         "2!",
         "3!",
         "4!",
         "5!"
        ],
        "type": "bars"
       },
       {
        "caption": "ABC, ACB, BAC, BCA, CBA, CAB theo thứ tự đệ quy đổi chỗ sinh ra: không thiếu, không trùng.",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5
        ],
        "items": [
         "ABC",
         "ACB",
         "BAC",
         "BCA",
         "CBA",
         "CAB"
        ],
        "label": "Hình Z — Đủ 6 thứ tự của A, B, C",
        "type": "array"
       }
      ],
      "input": "ban = [A, B, C]",
      "output": "ABC\nACB\nBAC\nBCA\nCBA\nCAB\nSố hoán vị: 6, số lần gọi: 16",
      "problem": "Liệt kê mọi thứ tự xếp hàng của ba bạn A, B, C bằng đệ quy hoán vị, đếm số hoán vị và số lần gọi hàm.",
      "proof": "Chọn phần tử đầu có n cách, phần còn lại là bài toán hoán vị n − 1 phần tử cho (n − 1)! cách, tổng n × (n − 1)! = n!. Đệ quy thử mọi lựa chọn và hoàn tác sau mỗi nhánh nên liệt kê đủ, mỗi thứ tự đúng một lần vì lựa chọn ở vị trí đầu tiên đã phân biệt các nhánh.",
      "pseudo": "hoan_vi(a, vi_tri):\n    NẾU vi_tri = độ dài a: IN a; TRẢ\n    LẶP i từ vi_tri tới cuối:\n        đổi a[vi_tri] với a[i]\n        hoan_vi(a, vi_tri + 1)\n        đổi lại (hoàn tác)",
      "python": "ban = [\"A\", \"B\", \"C\"]\nso_lan_goi = 0\nso_hoan_vi = 0\ndef hoan_vi(a, vi_tri):\n    global so_lan_goi, so_hoan_vi\n    so_lan_goi = so_lan_goi + 1\n    if vi_tri == len(a):\n        so_hoan_vi = so_hoan_vi + 1\n        print(\"\".join(a))\n        return\n    for i in range(vi_tri, len(a)):\n        a[vi_tri], a[i] = a[i], a[vi_tri]\n        hoan_vi(a, vi_tri + 1)\n        a[vi_tri], a[i] = a[i], a[vi_tri]\nhoan_vi(ban, 0)\nprint(\"Số hoán vị:\", str(so_hoan_vi) + \", số lần gọi:\", so_lan_goi)",
      "scratch": "khi bấm cờ xanh\nnói [Chọn phần tử cho vị trí tiếp theo, đệ quy xếp phần còn lại, rồi hoàn tác để thử lựa chọn khác.]",
      "table": {
       "head": [
        "Vị trí chọn",
        "Số cách chọn",
        "Tích lũy"
       ],
       "rows": [
        [
         "Đầu hàng",
         "3 (A, B, C)",
         "3"
        ],
        [
         "Thứ hai",
         "2 bạn còn lại",
         "3 × 2 = 6"
        ],
        [
         "Cuối hàng",
         "1 bạn còn lại",
         "6 × 1 = 6"
        ],
        [
         "Tổng",
         "3!",
         "6 hoán vị"
        ]
       ]
      },
      "variant": "Sinh hoán vị của 4 chữ số để lập số lớn nhất, nhỏ nhất; nhận ra 10 phần tử đã có 3 628 800 hoán vị nên liệt kê hết nhanh chóng bất khả thi."
     },
     "scenario": "Ba bạn A, B, C xếp hàng chụp ảnh có bao nhiêu thứ tự? Chọn bạn đứng đầu có 3 cách, bạn thứ hai còn 2 cách, bạn cuối 1 cách: 3 × 2 × 1 = 6 thứ tự. Đệ quy sinh hoán vị làm đúng việc đó: cố định vị trí đầu bằng từng lựa chọn, đệ quy xếp phần còn lại, rồi hoàn tác lựa chọn để thử lựa chọn khác. Thêm một bạn thứ tư, số thứ tự nhân bốn thành 24.",
     "slug": "sinh-hoan-vi",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đệ quy đổi chỗ–hoàn tác sinh hoán vị là dạng bài Bảng A kinh điển."
      },
      {
       "bang": "M1",
       "why": "Quy tắc nhân đếm số cách xếp hàng là toán tổ hợp lớp 5 mở rộng."
      }
     ],
     "title": "Sinh hoán vị — mọi thứ tự xếp hàng"
    },
    {
     "code": "4.10",
     "exercises": [
      {
       "hint": "Cùng cột 2; chéo cách 2 hàng nên cột 0 và 4. Hàng 3 bị cấm cột 0, 2, 4.",
       "level": "Dễ",
       "task": "Quân hậu ở (1,2). Hàng 3, những cột nào trên bàn 5 × 5 bị quân này đe dọa?"
      },
      {
       "hint": "Bàn 6 × 6 có 4 nghiệm. Dùng lại code bài mẫu đổi n.",
       "level": "Trung bình",
       "task": "Viết chương trình Python đếm nghiệm bài toán n quân hậu với n = 6."
      },
      {
       "hint": "Liệt kê tập 4 ô trong 16 có 1 820 tổ hợp, phần lớn cùng hàng hoặc cùng cột vô ích. Đặt theo hàng bảo đảm khác hàng và cắt nhánh xung đột từ sớm, chỉ 60 lần thử cột.",
       "level": "Nâng cao",
       "task": "Vì sao đặt theo hàng và kiểm tra ngay tốt hơn liệt kê mọi tập 4 ô trong 16 ô rồi kiểm tra?"
      },
      {
       "hint": "Chéo chính có hàng − cột không đổi, chéo phụ có hàng + cột không đổi. Ba tập hợp chứa các giá trị đã dùng; kiểm tra và cập nhật đều O(1).",
       "level": "Chuyên sâu",
       "task": "Thiết kế kiểm tra an toàn O(1) bằng ba tập hợp: cột đã dùng, chéo chính, chéo phụ. Chéo được đánh dấu bằng đại lượng nào?"
      }
     ],
     "goal": "Đặt các quân hậu không ăn nhau bằng quay lui theo hàng, cắt tỉa ngay khi một quân hậu bị cột hoặc đường chéo đe dọa.",
     "grades": [
      5
     ],
     "links": [
      "4.5",
      "4.9",
      "5.6"
     ],
     "misconception": {
      "right": "Đặt theo hàng và kiểm tra ràng buộc ngay khi đặt cắt bỏ phần lớn nhánh chết từ sớm. Bàn 4 × 4 chỉ cần 60 lần thử cột để tìm đủ 2 nghiệm, ít hơn rất nhiều so với liệt kê mù.",
      "wrong": "Quay lui thử mọi cách đặt 64 ô chọn 8 quân rồi mới kiểm tra."
     },
     "model": "nQueens",
     "predict": {
      "answer": 0,
      "explain": "Cột 1 cùng cột; cột 0 và 2 nằm trên hai đường chéo từ (0,1). Hàng 1 chỉ còn cột 3 an toàn.",
      "options": [
       "Cột 0, 1, 2 bị cấm, chỉ cột 3 an toàn",
       "Chỉ cột 1 bị cấm",
       "Không cột nào bị cấm"
      ],
      "q": "Đã đặt quân hậu ở hàng 0 cột 1. Hàng 1, cột nào bị cấm?"
     },
     "sample": {
      "formula": "Quay lui cắt tỉa theo ràng buộc cột và hai chéo; số nghiệm bàn 8 × 8 là 92. Bài mẫu bàn 4 × 4: 2 nghiệm sau 60 lần thử cột, mỗi lần thử kiểm tra tối đa số quân đã đặt.",
      "frames": [
       {
        "caption": "Đặt quân theo từng hàng từ trên xuống, mỗi hàng đúng một quân.",
        "items": [],
        "label": "Hình A — Bàn 4 × 4 trống",
        "rows": [
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "board"
       },
       {
        "caption": "Hàng 1 chỉ còn cột 3 an toàn; cột 0, 1, 2 bị cột và chéo đe dọa.",
        "hi": [
         1
        ],
        "items": [],
        "label": "Hình B — Quân đầu ở hàng 0 cột 1",
        "rows": [
         [
          "·",
          "♛",
          "·",
          "·"
         ],
         [
          "×",
          "×",
          "×",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "board"
       },
       {
        "caption": "Quân ở (0,1), (1,3), (2,0); hàng cuối còn cột 2 an toàn.",
        "items": [],
        "label": "Hình C — Ba quân đầu của nghiệm 1",
        "rows": [
         [
          "·",
          "♛",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "♛"
         ],
         [
          "♛",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "board"
       },
       {
        "caption": "Cột theo hàng [1, 3, 0, 2]: khác cột, khác chéo. Nghiệm còn lại là ảnh gương [2, 0, 3, 1].",
        "items": [],
        "label": "Hình Z — Nghiệm 1 hoàn chỉnh",
        "rows": [
         [
          "·",
          "♛",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "·",
          "♛"
         ],
         [
          "♛",
          "·",
          "·",
          "·"
         ],
         [
          "·",
          "·",
          "♛",
          "·"
         ]
        ],
        "type": "board"
       }
      ],
      "input": "n = 4",
      "output": "Nghiệm 1: cột [1, 3, 0, 2]\nNghiệm 2: cột [2, 0, 3, 1]\nSố nghiệm: 2, số lần thử cột: 60",
      "problem": "Đặt 4 quân hậu trên bàn 4 × 4 không ăn nhau bằng quay lui theo hàng. Liệt kê mọi nghiệm (cột của quân ở từng hàng) và đếm số lần thử cột.",
      "proof": "Mỗi hàng đặt đúng một quân nên hàng không bao giờ xung đột; thuật toán chỉ đặt quân vào cột không trùng cột và không cùng chéo với quân trước, nên mọi nghiệm tìm được đều hợp lệ. Mọi cách đặt hợp lệ đều được thử tới vì thuật toán chỉ bỏ qua cột đã xung đột, không bỏ qua cột an toàn nào.",
      "pseudo": "dat(hang):\n    NẾU hang = n: ghi nghiệm; TRẢ\n    LẶP cột từ 0 tới n − 1:\n        NẾU cột an toàn (khác cột, khác chéo):\n            đặt quân; dat(hang + 1); gỡ quân",
      "python": "n = 4\nnghiem = []\nso_lan_thu = 0\ndef dat(hang, cột_da_dat):\n    global so_lan_thu\n    if hang == n:\n        nghiem.append(cột_da_dat[:])\n        return\n    for cột in range(n):\n        so_lan_thu = so_lan_thu + 1\n        an_toan = True\n        for r, c in enumerate(cột_da_dat):\n            if c == cột or abs(c - cột) == hang - r:\n                an_toan = False\n        if an_toan:\n            cột_da_dat.append(cột)\n            dat(hang + 1, cột_da_dat)\n            cột_da_dat.pop()\ndat(0, [])\nfor i, ngh in enumerate(nghiem, 1):\n    print(\"Nghiệm\", str(i) + \": cột\", ngh)\nprint(\"Số nghiệm:\", str(len(nghiem)) + \", số lần thử cột:\", so_lan_thu)",
      "scratch": "khi bấm cờ xanh\nnói [Đặt quân theo từng hàng, cột nào bị đe dọa thì bỏ qua ngay; hết cột an toàn thì quay lui hàng trước.]",
      "table": {
       "head": [
        "Hàng",
        "Cột thử",
        "Kết quả"
       ],
       "rows": [
        [
         "0",
         "0 rồi 1",
         "Nhánh cột 0 dẫn tới ngõ cụt, quay lui; cột 1 đi tiếp"
        ],
        [
         "1",
         "3 (0, 1, 2 bị cấm)",
         "Đặt quân (1,3)"
        ],
        [
         "2",
         "0",
         "Đặt quân (2,0)"
        ],
        [
         "3",
         "2",
         "Nghiệm 1: [1, 3, 0, 2]"
        ],
        [
         "Quay lui toàn cục",
         "Các nhánh còn lại",
         "Nghiệm 2: [2, 0, 3, 1]; tổng 60 lần thử cột"
        ]
       ]
      },
      "variant": "Chạy n = 8 và đếm 92 nghiệm, đo thời gian; thử n = 12 để cảm nhận bùng nổ tổ hợp dù đã cắt tỉa."
     },
     "scenario": "Bài toán cổ điển: đặt 8 quân hậu trên bàn cờ 8 × 8 sao cho không quân nào ăn quân nào, tức khác hàng, khác cột, khác hai đường chéo. Thuật toán đặt từng hàng một: thử từng cột, cột nào bị quân trước đe dọa thì bỏ qua ngay không đi sâu nữa — đó là cắt tỉa. Hàng nào không còn cột an toàn thì quay lui đổi lựa chọn hàng trước. Bản thu nhỏ 4 × 4 có đúng 2 cách đặt.",
     "slug": "tam-quan-hau",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Quay lui có ràng buộc và cắt tỉa là dạng bài nâng cao kinh điển của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Cột và đường chéo đe dọa là hình học bàn cờ, đếm nghiệm là tổ hợp."
      }
     ],
     "title": "Tám quân hậu — quay lui có ràng buộc"
    },
    {
     "code": "4.11",
     "exercises": [
      {
       "hint": "3⁵ = 243 tam giác; diện tích (3/4)⁵ = 243/1024, chưa tới một phần tư.",
       "level": "Dễ",
       "task": "Tam giác Sierpinski mức 5 có bao nhiêu tam giác đặc và diện tích còn lại là bao nhiêu?"
      },
      {
       "hint": "Tổng đoạn 1 + 2 + 4 + ... + 64 = 127 đoạn nếu tính cả thân ở mức 0 tới mức 6.",
       "level": "Trung bình",
       "task": "Viết chương trình Python đệ quy đếm số đoạn thẳng của cây fractal: mỗi cành sinh 2 cành con, sâu 6 mức."
      },
      {
       "hint": "Diện tích nhân 3/4 mỗi mức nên (3/4)^k tiến về 0. Hình giới hạn vẫn chứa vô số điểm của các góc tam giác, diện tích 0 nhưng không rỗng — tính chất lạ của fractal.",
       "level": "Nâng cao",
       "task": "Vì sao diện tích Sierpinski tiến về 0 khi mức tăng vô hạn, nhưng hình vẫn còn đó?"
      },
      {
       "hint": "Ví dụ hình vuông chia 4, bỏ 1 góc: số mảnh 3^k, diện tích (3/4)^k. Trình bày quy tắc đệ quy và hai công thức lũy thừa tương ứng.",
       "level": "Chuyên sâu",
       "task": "Thiết kế quy tắc fractal riêng của em: hình gốc, cách chia, phần bỏ đi; tính số mảnh và tỉ lệ diện tích sau k mức bằng công thức."
      }
     ],
     "goal": "Vẽ hình fractal bằng đệ quy: mỗi hình chứa các bản sao nhỏ hơn của chính nó, số mảnh nhân lên theo cấp số nhân qua từng mức.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.1",
      "4.4",
      "4.3"
     ],
     "misconception": {
      "right": "Fractal sinh bởi một quy tắc đệ quy chính xác: thay mỗi mảnh bằng các bản sao thu nhỏ. Số mảnh, diện tích còn lại đều tính được bằng công thức lũy thừa.",
      "wrong": "Fractal là hình vẽ tay trang trí, không có thuật toán hay công thức gì phía sau."
     },
     "model": "fractalTree",
     "predict": {
      "answer": 0,
      "explain": "Mỗi mức nhân số tam giác với 3: 1, 3, 9, 27, 81. Mức 4 có 3⁴ = 81 tam giác.",
      "options": [
       "81 tam giác",
       "12 tam giác",
       "16 tam giác"
      ],
      "q": "Tam giác Sierpinski mức 4 có bao nhiêu tam giác đặc nhỏ nhất?"
     },
     "sample": {
      "formula": "Số tam giác mức k là 3^k; diện tích còn lại (3/4)^k vì mỗi mức giữ 3 trong 4 phần diện tích bằng nhau. Đệ quy vẽ tốn O(3^k) hình nhỏ nhất.",
      "frames": [
       {
        "caption": "Hình gốc chưa bỏ phần nào, diện tích tính là 1.",
        "hi": [
         0
        ],
        "items": [
         1
        ],
        "label": "Hình A — Mức 0: một tam giác đặc",
        "labels": [
         "mức 0"
        ],
        "type": "bars"
       },
       {
        "caption": "Bỏ tam giác giữa, còn 3 tam giác, diện tích còn 3/4.",
        "hi": [
         1
        ],
        "items": [
         1,
         3
        ],
        "label": "Hình B — Mức 1: ba tam giác góc",
        "labels": [
         "mức 0",
         "mức 1"
        ],
        "type": "bars"
       },
       {
        "caption": "Mỗi tam giác góc lại bỏ giữa: 3 × 3 = 9 tam giác, diện tích (3/4)² = 9/16.",
        "hi": [
         2
        ],
        "items": [
         1,
         3,
         9
        ],
        "label": "Hình C — Mức 2: chín tam giác",
        "labels": [
         "mức 0",
         "mức 1",
         "mức 2"
        ],
        "type": "bars"
       },
       {
        "caption": "27 tam giác nhỏ, diện tích còn (3/4)³ = 27/64, chưa tới một nửa hình gốc.",
        "done": [
         3
        ],
        "items": [
         1,
         3,
         9,
         27
        ],
        "label": "Hình Z — Mức 3: hai mươi bảy tam giác",
        "labels": [
         "mức 0",
         "mức 1",
         "mức 2",
         "mức 3"
        ],
        "type": "bars"
       }
      ],
      "input": "muc = 3",
      "output": "Mức 0: 1 tam giác\nMức 1: 3 tam giác\nMức 2: 9 tam giác\nMức 3: 27 tam giác\nDiện tích còn lại: 27/64",
      "problem": "Dựng tam giác Sierpinski tới mức 3: mỗi mức thay mỗi tam giác đặc bằng 3 tam giác góc bằng nửa kích thước. Đếm số tam giác đặc ở mỗi mức và tỉ lệ diện tích còn lại.",
      "proof": "Mỗi tam giác đặc sinh đúng 3 tam giác con không chồng nhau, nên số tam giác nhân 3 mỗi mức: mức 3 có 27. Mỗi tam giác con có diện tích 1/4 tam giác cha, ba con giữ 3/4 diện tích; sau 3 mức còn (3/4)³ = 27/64.",
      "pseudo": "ve(tam_giac, muc):\n    NẾU muc = 0: tô đặc tam_giac; TRẢ\n    chia tam_giac thành 4 tam giác con bằng nhau\n    ve(ba tam giác góc, muc − 1)  (bỏ tam giác giữa)",
      "python": "def dem_tam_giac(muc):\n    if muc == 0:\n        return 1\n    return 3 * dem_tam_giac(muc - 1)\nfor muc in range(4):\n    print(\"Mức\", str(muc) + \":\", dem_tam_giac(muc), \"tam giác\")\ntu = 3 ** 3\nmau = 4 ** 3\nprint(\"Diện tích còn lại:\", str(tu) + \"/\" + str(mau))",
      "scratch": "khi bấm cờ xanh\nnói [Vẽ một tam giác, gọi chính mình vẽ ba tam giác góc nhỏ hơn, dừng ở mức sâu cho trước.]",
      "table": {
       "head": [
        "Mức",
        "Số tam giác đặc",
        "Diện tích còn lại"
       ],
       "rows": [
        [
         "0",
         "1",
         "1"
        ],
        [
         "1",
         "3",
         "3/4"
        ],
        [
         "2",
         "9",
         "9/16"
        ],
        [
         "3",
         "27",
         "27/64"
        ]
       ]
      },
      "variant": "Đổi quy tắc: hình vuông bỏ ô giữa trong lưới 3 × 3 (thảm Sierpinski) giữ 8/9 diện tích mỗi mức; tính số ô và diện tích sau 3 mức."
     },
     "scenario": "Tam giác Sierpinski bắt đầu từ một tam giác đặc. Nối trung điểm ba cạnh, bỏ tam giác giữa, còn ba tam giác góc giống hệt hình gốc thu nhỏ một nửa. Lặp lại việc bỏ giữa cho từng tam giác còn lại: mức 1 có 3 tam giác, mức 2 có 9, mức 3 có 27. Đệ quy vẽ hình này tự nhiên như hơi thở: vẽ một tam giác, rồi gọi chính mình vẽ ba tam giác con nhỏ hơn, dừng khi đạt mức sâu cho trước.",
     "slug": "hinh-fractal",
     "status": "sau",
     "tht": [
      {
       "bang": "D1",
       "why": "Vẽ fractal bằng khối lệnh đệ quy trong Scratch là sản phẩm nghệ thuật thuật toán rất hợp Bảng D1."
      },
      {
       "bang": "M1",
       "why": "Lũy thừa 3^k và phân số (3/4)^k là toán số học trong hình học tự đồng dạng."
      }
     ],
     "title": "Hình fractal — đệ quy vẽ hình tự đồng dạng"
    },
    {
     "code": "4.12",
     "exercises": [
      {
       "hint": "2¹ = 2, 2² = 4, 2⁵ = 32, 2¹⁰ = 1024. Đường chia đôi 10 → 5 → 2 → 1 → 0.",
       "level": "Dễ",
       "task": "Tính 2^10 bằng lũy thừa nhanh, ghi các lũy thừa trung gian và số phép nhân."
      },
      {
       "hint": "7^9 = 40 353 607. Số mũ 9 = 1001₂, phép nhân ít hơn hẳn 8 lần nhân lặp.",
       "level": "Trung bình",
       "task": "Viết chương trình Python lũy thừa nhanh tính 7^9 và đếm phép nhân."
      },
      {
       "hint": "n lẻ thì n = 2 × (n//2) + 1, bình phương nửa mới cho x^(n−1), thiếu một thừa số x. Quên sẽ ra 3^12 thay vì 3^13.",
       "level": "Nâng cao",
       "task": "Vì sao số mũ lẻ phải nhân thêm một lần x, và điều gì xảy ra nếu quên?"
      },
      {
       "hint": "Khoảng 10 bình phương cộng vài phép nhân phụ, tổng dưới 20, so với 999 phép nhân lặp. Mã hóa khóa công khai lũy thừa mô-đun số mũ rất lớn dựa đúng vào kĩ thuật này.",
       "level": "Chuyên sâu",
       "task": "Ước lượng số phép nhân lũy thừa nhanh cho 2^1000 và so với nhân lặp; nêu ứng dụng trong mã hóa."
      }
     ],
     "goal": "Tính lũy thừa lớn bằng chia để trị: bình phương kết quả của nửa số mũ, giảm số phép nhân từ n xuống khoảng log n.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.4",
      "4.1",
      "8.3",
      "6.6"
     ],
     "misconception": {
      "right": "Số phép nhân tỉ lệ với số chữ số nhị phân của số mũ, tức log2(n). Số mũ gấp đôi chỉ thêm khoảng một phép bình phương.",
      "wrong": "Lũy thừa nhanh chỉ là mẹo viết tắt, số phép nhân vẫn tỉ lệ với số mũ."
     },
     "model": "fastPow",
     "predict": {
      "answer": 0,
      "explain": "Chia đôi số mũ mỗi lần: 10 → 5 → 2 → 1 → 0. Chỉ các số mũ trên đường chia đôi mới cần tính.",
      "options": [
       "5⁵, rồi 5², rồi 5¹",
       "5⁹ như nhân lặp",
       "5¹⁰⁰"
      ],
      "q": "Tính 5¹⁰ bằng lũy thừa nhanh: 5¹⁰ = (5⁵)². Cần tính tiếp lũy thừa nào?"
     },
     "sample": {
      "formula": "Số phép nhân khoảng log2(n) bình phương cộng số bit 1 của n: với 13 = 1101₂, cần 3 bình phương và các phép nhân phụ, tổng 7. Nhân lặp cần n − 1 = 12. Tổng quát O(log n) thay vì O(n).",
      "frames": [
       {
        "caption": "Đường chia đôi: 13 → 6 → 3 → 1 → 0. Chỉ 5 khung gọi đệ quy.",
        "hi": [
         0
        ],
        "items": [
         13,
         6,
         3,
         1,
         0
        ],
        "label": "Hình A — Số mũ 13 chia đôi dần",
        "pointers": {
         "bắt đầu": 0
        },
        "type": "array"
       },
       {
        "caption": "3¹ = 3; 3³ = 3 × (3¹)² = 27.",
        "hi": [
         1
        ],
        "items": [
         3,
         27
        ],
        "label": "Hình B — Kết quả trả lên: 3¹ và 3³",
        "labels": [
         "3^1",
         "3^3"
        ],
        "type": "array"
       },
       {
        "caption": "3⁶ = (3³)² = 27² = 729, một phép nhân thay cho ba lần nhân 3.",
        "hi": [
         1
        ],
        "items": [
         27,
         729
        ],
        "label": "Hình C — Bình phương lên 3⁶",
        "labels": [
         "3^3",
         "3^6"
        ],
        "type": "array"
       },
       {
        "caption": "Bảy phép nhân tất cả, nhân lặp cần mười hai.",
        "done": [
         1
        ],
        "items": [
         729,
         1594323
        ],
        "label": "Hình Z — 3¹³ = 3 × (3⁶)² = 1 594 323",
        "labels": [
         "3^6",
         "3^13"
        ],
        "type": "array"
       }
      ],
      "input": "x = 3, n = 13",
      "output": "3^13 = 1594323\nSố phép nhân: 7 (nhân lặp cần 12)",
      "problem": "Tính 3^13 bằng lũy thừa nhanh đệ quy, đếm số phép nhân và đối chiếu nhân lặp.",
      "proof": "Nếu n chẵn, x^n = (x^(n/2))²; nếu n lẻ, x^n = x × (x^((n−1)/2))². Mỗi bước số mũ giảm một nửa nên đệ quy sâu log2(n) khung. Kiểm chứng: 3¹ = 3, 3³ = 27, 3⁶ = 729, 3¹³ = 3 × 729² = 1 594 323.",
      "pseudo": "luy_thua(x, n):\n    NẾU n = 0: TRẢ 1\n    nua ← luy_thua(x, n // 2)\n    NẾU n chẵn: TRẢ nua × nua\n    NGƯỢC LẠI: TRẢ x × nua × nua",
      "python": "so_phep_nhan = 0\ndef luy_thua(x, n):\n    global so_phep_nhan\n    if n == 0:\n        return 1\n    nua = luy_thua(x, n // 2)\n    so_phep_nhan = so_phep_nhan + 1\n    ket_qua = nua * nua\n    if n % 2 == 1:\n        so_phep_nhan = so_phep_nhan + 1\n        ket_qua = ket_qua * x\n    return ket_qua\nprint(\"3^13 =\", luy_thua(3, 13))\nprint(\"Số phép nhân:\", so_phep_nhan, \"(nhân lặp cần 12)\")",
      "scratch": "khi bấm cờ xanh\nnói [Chia đôi số mũ, bình phương kết quả nửa, số mũ lẻ thì nhân thêm một lần x.]",
      "table": {
       "head": [
        "Khung tính",
        "Công thức",
        "Kết quả",
        "Phép nhân tích lũy"
       ],
       "rows": [
        [
         "3^0",
         "Trường hợp cơ sở",
         "1",
         "0"
        ],
        [
         "3^1",
         "3 × (3^0)²",
         "3",
         "2"
        ],
        [
         "3^3",
         "3 × (3^1)²",
         "27",
         "4"
        ],
        [
         "3^6",
         "(3^3)²",
         "729",
         "5"
        ],
        [
         "3^13",
         "3 × (3^6)²",
         "1 594 323",
         "7"
        ]
       ]
      },
      "variant": "Tính 2^100 bằng lũy thừa nhanh và đếm phép nhân; mở rộng lũy thừa mô-đun cho mã hóa 8.3, nơi số mũ hàng trăm chữ số vẫn tính được nhờ chia đôi."
     },
     "scenario": "Tính 3¹³ bằng nhân lặp cần 12 phép nhân. Lũy thừa nhanh nhận ra 3¹³ = 3 × (3⁶)² và 3⁶ = (3³)², 3³ = 3 × (3¹)². Chỉ cần tính các lũy thừa 3¹, 3³, 3⁶, 3¹³ lồng nhau: 7 phép nhân thay vì 12. Số mũ càng lớn, chênh lệch càng khủng khiếp: 2¹⁰⁰⁰ nhân lặp cần 999 phép nhân, lũy thừa nhanh khoảng 15 phép nhân.",
     "slug": "luy-thua-nhanh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Chia đôi số mũ đệ quy là bài Python nâng cao rèn trường hợp chẵn–lẻ."
      },
      {
       "bang": "M1",
       "why": "Quy tắc lũy thừa (x^a)² = x^(2a) và số mũ nhị phân là toán số học sâu."
      }
     ],
     "title": "Lũy thừa nhanh — bình phương liên tiếp"
    }
   ],
   "slug": "de-quy-chia-de-tri",
   "status": "sau",
   "tag": "Bài lớn tự thu nhỏ"
  },
  {
   "color": "#d97706",
   "desc": "Đỉnh, cạnh, BFS, DFS, Dijkstra, A*, tô-pô, thành phần liên thông, đường Euler, luồng cực đại, tô màu và Bellman–Ford: tìm đường trong thế giới đầy ngã rẽ.",
   "id": 5,
   "name": "Đồ thị & đường đi",
   "nodes": [
    {
     "code": "5.1",
     "exercises": [
      {
       "hint": "Đỉnh bậc 1 là H (Phòng thiết bị). F kề với C và G.",
       "level": "Dễ",
       "task": "Trên bản đồ bài mẫu, địa điểm nào chỉ có đúng một con đường vào? Từ Căng tin F có thể đi thẳng tới những đâu?"
      },
      {
       "hint": "F bậc 3, H bậc 2, 11 cạnh, tổng bậc 22. H → F → C → A dài 3 cạnh, ngắn hơn H → D → B → A cũng 3 cạnh — hai đường cùng ngắn nhất.",
       "level": "Trung bình",
       "task": "Thêm cạnh F–H vào bản đồ bài mẫu. Tính lại bậc của F và H, số cạnh và tổng bậc. Đường đi ngắn nhất từ H tới A nay dài mấy cạnh, đi qua đâu?"
      },
      {
       "hint": "Tổng bậc sẽ là 5 × 3 = 15, số lẻ, nhưng tổng bậc luôn bằng 2 × số cạnh nên phải chẵn.",
       "level": "Nâng cao",
       "task": "Một bạn khẳng định vẽ được đồ thị 5 đỉnh mà mỗi đỉnh đều có bậc 3. Chứng minh bạn sai mà không cần thử vẽ."
      },
      {
       "hint": "Tổng bậc chẵn, phần đóng góp của các đỉnh bậc chẵn là chẵn, nên phần của các đỉnh bậc lẻ phải chẵn — mà tổng của k số lẻ chẵn khi và chỉ khi k chẵn. Có hướng: tổng bậc ra = tong bậc vào = số cạnh, vì mỗi cạnh đóng góp 1 bậc ra và 1 bậc vào.",
       "level": "Chuyên sâu",
       "task": "Chứng minh trong mọi đồ thị, số đỉnh có bậc lẻ luôn là số chẵn. Sau đó xét đồ thị có hướng (đường một chiều): công thức tổng bậc đổi thành gì?"
      }
     ],
     "goal": "Đọc một bản đồ thành đồ thị: đỉnh là nơi chốn, cạnh là đường nối, bậc của đỉnh là số đường chạm vào nó; kiểm tra một đường đi có hợp lệ hay không.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.2",
      "5.3",
      "7.5"
     ],
     "misconception": {
      "right": "Đồ thị chỉ gồm đỉnh và cạnh nối chúng. Dời vị trí các đỉnh trên giấy mà không đổi cạnh thì vẫn là một đồ thị. Độ dài vẽ trên giấy không có ý nghĩa trừ khi cạnh được ghi trọng số (nút 5.4).",
      "wrong": "Đồ thị là hình vẽ: hai bản đồ vẽ khác nhau thì là hai đồ thị khác nhau, và cạnh dài hơn trên giấy nghĩa là đường đi xa hơn."
     },
     "model": "graphBasics",
     "predict": {
      "answer": 1,
      "explain": "Mỗi con đường có hai đầu nên đóng góp 1 vào bậc của địa điểm ở đầu này và 1 vào bậc của địa điểm ở đầu kia. 10 cạnh đóng góp 10 × 2 = 20 vào tổng bậc.",
      "options": [
       "10, bằng số con đường",
       "20, gấp đôi số con đường",
       "8, bằng số địa điểm"
      ],
      "q": "Bản đồ trường có 8 địa điểm và 10 con đường nối. Cộng bậc của cả 8 địa điểm (mỗi địa điểm đếm số đường chạm vào nó) sẽ được bao nhiêu?"
     },
     "sample": {
      "formula": "Tổng bậc của mọi đỉnh = 2 × số cạnh. Ở bài mẫu: 20 = 2 × 10. Hệ quả: biết tổng bậc thì suy ra số cạnh, và tổng bậc không bao giờ là số lẻ.",
      "frames": [
       {
        "caption": "Đỉnh là địa điểm, cạnh là con đường hai chiều. H (Phòng thiết bị) chỉ có một đường vào duy nhất qua D — đỉnh bậc 1 gọi là lá.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         0,
         7
        ],
        "items": [
         "A Cổng",
         "B Lớp học",
         "C Sân",
         "D Phòng Tin",
         "E Thư viện",
         "F Căng tin",
         "G Nhà thi đấu",
         "H Thiết bị"
        ],
        "label": "Hình A — Tám địa điểm, mười con đường",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "E",
          "B"
         ],
         [
          "E",
          "C"
         ],
         [
          "E",
          "G"
         ]
        ],
        "caption": "E kề với B, C và G: ba cạnh chạm vào E nên bậc của E là 3. Danh sách kề của một đỉnh chính là danh sách hàng xóm của nó.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         1,
         2,
         4,
         6
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình B — Hàng xóm của Thư viện E",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "Năm đỉnh bậc 3 là các ngã ba của trường. Cộng mọi bậc: 2+3+3+3+3+2+3+1 = 20 = 2 × 10 cạnh.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         1,
         2,
         3,
         4,
         6
        ],
        "items": [
         "A·2",
         "B·3",
         "C·3",
         "D·3",
         "E·3",
         "F·2",
         "G·3",
         "H·1"
        ],
        "label": "Hình C — Bậc của từng đỉnh",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "Ba cặp liên tiếp A–B, B–D, D–G đều là cạnh thật nên đường đi hợp lệ, dài 3 cạnh. Đường đi là dãy đỉnh mà hai đỉnh liên tiếp luôn kề nhau.",
        "done": [
         0,
         1,
         3,
         6
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         0,
         1,
         3,
         6
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình Z — Đường đi A → B → D → G",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "G"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       }
      ],
      "input": "A: B, C · B: A, D, E · C: A, E, F · D: B, H, G · E: B, C, G · F: C, G · G: D, E, F · H: D",
      "output": "Số đỉnh: 8\nSố cạnh: 10\nBậc: A=2, B=3, C=3, D=3, E=3, F=2, G=3, H=1\nKề với E: B, C, G\nĐường đi A → B → D → G: 3 cạnh",
      "problem": "Bản đồ trường gồm 8 địa điểm A–H nối nhau bởi 10 con đường hai chiều (danh sách kề ở dữ liệu vào). Đếm số đỉnh, số cạnh, bậc của từng địa điểm; liệt kê các địa điểm kề với Thư viện E; kiểm tra đường A → B → D → G có đi được không và dài mấy cạnh.",
      "proof": "Đếm các đầu cạnh theo hai cách. Cách một: mỗi cạnh có đúng hai đầu nên tổng số đầu cạnh là 2 × 10 = 20. Cách hai: tại mỗi đỉnh, số đầu cạnh chạm vào đúng bằng bậc của đỉnh, nên tổng số đầu cạnh cũng bằng tổng bậc 2+3+3+3+3+2+3+1 = 20. Hai cách đếm cùng một thứ nên bằng nhau — đó là toàn bộ chứng minh. Vì tổng bậc là số chẵn mà các đỉnh bậc chẵn đóng góp phần chẵn, số đỉnh bậc lẻ phải là số chẵn: trong bài mẫu các đỉnh bậc lẻ là B, C, D, E, G, H — đúng 6 đỉnh.",
      "pseudo": "ĐỌC danh sách kề ke[đỉnh] cho mọi đỉnh\ntong_bac ← 0\nVỚI mỗi đỉnh v:\n    bậc[v] ← số phần tử của ke[v]\n    tong_bac ← tong_bac + bậc[v]\nso_canh ← tong_bac / 2\nIN số đỉnh, so_canh, bậc từng đỉnh\nIN ke[E]\nKIỂM TRA đường A → B → D → G:\n    mỗi cặp liên tiếp phải nằm trong danh sách kề của nhau",
      "python": "ke = {\n    \"A\": [\"B\", \"C\"],\n    \"B\": [\"A\", \"D\", \"E\"],\n    \"C\": [\"A\", \"E\", \"F\"],\n    \"D\": [\"B\", \"H\", \"G\"],\n    \"E\": [\"B\", \"C\", \"G\"],\n    \"F\": [\"C\", \"G\"],\n    \"G\": [\"D\", \"E\", \"F\"],\n    \"H\": [\"D\"],\n}\n\ntong_bac = 0\nbac = []\nfor dinh in ke:\n    bac.append(dinh + \"=\" + str(len(ke[dinh])))\n    tong_bac = tong_bac + len(ke[dinh])\n\nduong_di = [\"A\", \"B\", \"D\", \"G\"]\nhop_le = True\nfor i in range(len(duong_di) - 1):\n    if duong_di[i + 1] not in ke[duong_di[i]]:\n        hop_le = False\n\nprint(\"Số đỉnh:\", len(ke))\nprint(\"Số cạnh:\", tong_bac // 2)\nprint(\"Bậc:\", \", \".join(bac))\nprint(\"Kề với E:\", \", \".join(ke[\"E\"]))\nprint(\"Đường đi\", \" → \".join(duong_di) + \":\", len(duong_di) - 1, \"cạnh\")",
      "scratch": "// Mỗi địa điểm là một nhân vật; danh sách [ke v] chứa các cặp \"A-B\", \"A-C\", ...\nkhi bấm cờ xanh\nđặt [so_canh v] thành ((độ dài của [ke v]) )\nnói (kết hợp [Số cạnh: ] (so_canh)) trong (2) giây\n// Đếm bậc của E: duyệt danh sách cạnh, cạnh nào chứa E thì tăng biến đếm\nđặt [bac_E v] thành (0)\nđặt [i v] thành (1)\nlặp lại (độ dài của [ke v]) lần\n    nếu <(mục (i) của [ke v]) chứa [E]?> thì\n        thay đổi [bac_E v] một lượng (1)\n    thay đổi [i v] một lượng (1)\nnói (kết hợp [Bậc của E: ] (bac_E)) trong (2) giây",
      "table": {
       "head": [
        "Đỉnh",
        "Địa điểm",
        "Kề với",
        "Bậc"
       ],
       "rows": [
        [
         "A",
         "Cổng trường",
         "B, C",
         2
        ],
        [
         "B",
         "Dãy lớp học",
         "A, D, E",
         3
        ],
        [
         "C",
         "Sân trường",
         "A, E, F",
         3
        ],
        [
         "D",
         "Phòng Tin học",
         "B, H, G",
         3
        ],
        [
         "E",
         "Thư viện",
         "B, C, G",
         3
        ],
        [
         "F",
         "Căng tin",
         "C, G",
         2
        ],
        [
         "G",
         "Nhà thi đấu",
         "D, E, F",
         3
        ],
        [
         "H",
         "Phòng thiết bị",
         "D",
         1
        ],
        [
         "Tổng",
         "8 đỉnh",
         "10 cạnh",
         "20 = 2 × 10"
        ]
       ]
      },
      "variant": "Trường mở thêm một con đường nối thẳng Căng tin F với Phòng thiết bị H. Chỉ hai bậc thay đổi: F từ 2 lên 3, H từ 1 lên 2; số cạnh thành 11 và tổng bậc thành 22 — vẫn đúng công thức. H không còn là lá, và từ H tới G nay có đường H → F → G chỉ 2 cạnh thay vì H → D → G cũng 2 cạnh: thêm cạnh không bao giờ làm đường ngắn nhất dài ra."
     },
     "scenario": "Sơ đồ trường học, bản đồ đường phố, mạng bạn bè trong lớp — tất cả đều gồm những điểm được nối với nhau bằng các đường. Máy tính không nhìn thấy hình vẽ: nó chỉ giữ danh sách đỉnh và danh sách cạnh. Nắm được hai danh sách đó là nắm được toàn bộ bản đồ.",
     "slug": "dinh-va-canh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đọc danh sách cạnh, đếm bậc, kiểm tra đường đi là dạng bài đồ thị cơ bản bằng Python: danh sách kề là một từ điển các danh sách."
      },
      {
       "bang": "M1",
       "why": "Tổng bậc bằng hai lần số cạnh là một chứng minh đếm hai cách kinh điển; hệ quả: số đỉnh bậc lẻ luôn là số chẵn."
      },
      {
       "bang": "D1",
       "why": "Vẽ bản đồ trường trong Scratch: mỗi địa điểm là một nhân vật, đường nối là nét vẽ, nhân vật chỉ được đi dọc theo cạnh."
      }
     ],
     "title": "Đỉnh và cạnh"
    },
    {
     "code": "5.2",
     "exercises": [
      {
       "hint": "Lớp 0: A. Lớp 1: B, C. Lớp 2: D, E, F. Lớp 3: G, H.",
       "level": "Dễ",
       "task": "Chạy tay BFS từ Cổng A trên bản đồ bài mẫu nhưng chỉ ghi các lớp khoảng cách: lớp 0, lớp 1, lớp 2, lớp 3 gồm những đỉnh nào?"
      },
      {
       "hint": "Thứ tự thăm C, A, E, F, B, G, D, H; khoảng cách C=0, A=1, E=1, F=1, B=2, G=2, D=3, H=4; đường C → A → B → D → H.",
       "level": "Trung bình",
       "task": "Chạy BFS từ Sân trường C (thứ tự hàng xóm như danh sách kề bài mẫu). Ghi thứ tự thăm, khoảng cách tới mọi đỉnh và đường ngắn nhất từ C tới Phòng thiết bị H."
      },
      {
       "hint": "Ngăn xếp cho thứ tự đi sâu kiểu DFS (nút 5.3): đỉnh xa có thể bị thăm trước đỉnh gần, nên lần đầu chạm đích không còn bảo đảm ngắn nhất.",
       "level": "Nâng cao",
       "task": "Một bạn thay hàng đợi bằng ngăn xếp (lấy đỉnh mới vào nhất ra trước) nhưng vẫn gọi là BFS. Chạy thử từ A trên bản đồ bài mẫu: thứ tự thăm đổi thế nào và vì sao tính chất lớp khoảng cách bị phá vỡ?"
      },
      {
       "hint": "Mỗi đỉnh vào/ra hàng đợi một lần (V), mỗi cạnh xét từ hai đầu (2E). Ở nút 5.4, A → C → E → F chỉ 3 cạnh nhưng tốn 10 phút, trong khi A → B → D → E → F có 4 cạnh mà chỉ 9 phút.",
       "level": "Chuyên sâu",
       "task": "Chứng minh BFS chạy trong thời gian O(V + E) với danh sách kề, và chỉ ra một đồ thị có trọng số mà đường ít cạnh nhất không phải đường rẻ nhất (dùng bản đồ ở nút 5.4)."
      }
     ],
     "goal": "Dùng hàng đợi để lan sóng theo từng lớp khoảng cách từ điểm xuất phát, tìm đường đi ít cạnh nhất và chứng minh vì sao sóng chạm đích lần đầu là đường ngắn nhất.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.3",
      "5.6",
      "7.3"
     ],
     "misconception": {
      "right": "BFS chỉ đếm số cạnh: nó tối ưu số cạnh, ngầm giả định mọi cạnh dài bằng nhau. Khi cạnh có độ dài khác nhau phải dùng Dijkstra (nút 5.4) — đường ít cạnh nhất có thể là đường tốn thời gian nhất.",
      "wrong": "BFS tìm đường ngắn nhất theo độ dài thật của con đường, kể cả khi các con đường dài ngắn khác nhau."
     },
     "model": "bfsWave",
     "predict": {
      "answer": 1,
      "explain": "Lớp 1 là B, C (kề A). Lớp 2 là D, E, F. G kề với D, E, F nên thuộc lớp 3: đường A → B → D → G dài 3 cạnh, và không có đường nào ngắn hơn vì G không kề A cũng không kề B hay C.",
      "options": [
       "Lớp 2, đường dài 2 cạnh",
       "Lớp 3, đường dài 3 cạnh",
       "Lớp 4, đường dài 4 cạnh"
      ],
      "q": "Từ Cổng A, sóng BFS lan trên bản đồ trường (nút 5.1). Nhà thi đấu G bị sóng chạm tới ở lớp khoảng cách nào, và đường đi ngắn nhất từ A tới G dài mấy cạnh?"
     },
     "sample": {
      "formula": "Khoảng cách BFS thỏa mãn: dist[v] = dist[cha của v] + 1, và các đỉnh rời hàng đợi theo thứ tự khoảng cách không giảm. Chi phí: mỗi đỉnh vào hàng đợi đúng một lần, mỗi cạnh được xét từ hai đầu, nên tổng công việc tỉ lệ với V + E — viết là O(V + E). Bài mẫu xét 20 lần cạnh kề = 2 × 10 cạnh.",
      "frames": [
       {
        "caption": "Hàng đợi ban đầu chỉ có A với khoảng cách 0. A được đánh dấu đã thăm ngay khi vào hàng đợi để không ai xếp hàng hai lần.",
        "done": [],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "A·0",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình A — Viên đá rơi tại Cổng A",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ]
        ],
        "caption": "Lấy A ra khỏi hàng đợi, B và C vào hàng với khoảng cách 1. Lấy B rồi C ra, D, E, F vào hàng với khoảng cách 2. Hàng đợi lúc này: D, E, F.",
        "done": [
         "A",
         "B",
         "C"
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         3,
         4,
         5
        ],
        "items": [
         "A·0",
         "B·1",
         "C·1",
         "D·2",
         "E·2",
         "F·2",
         "G",
         "H"
        ],
        "label": "Hình B — Lớp 1 và lớp 2 hiện ra",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "caption": "Lấy D ra: hàng xóm H và G chưa thăm nên vào hàng với khoảng cách 3, cha của cả hai là D. Mọi đỉnh đã có khoảng cách; hàng đợi còn E, F, H, G.",
        "done": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         4,
         5,
         6,
         7
        ],
        "items": [
         "A·0",
         "B·1",
         "C·1",
         "D·2",
         "E·2",
         "F·2",
         "G·3",
         "H·3"
        ],
        "label": "Hình C — Lớp 3: H và G bị chạm tới",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "Truy vết đỉnh cha từ G: G ← D ← B ← A, đảo ngược được đường ngắn nhất 3 cạnh. Thứ tự thăm A, B, C, D, E, F, H, G đúng theo lớp khoảng cách tăng dần.",
        "done": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         0,
         1,
         3,
         6
        ],
        "items": [
         "A·0",
         "B·1",
         "C·1",
         "D·2",
         "E·2",
         "F·2",
         "G·3",
         "H·3"
        ],
        "label": "Hình Z — Sóng phủ kín, đường A → B → D → G",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "G"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       }
      ],
      "input": "A: B, C · B: A, D, E · C: A, E, F · D: B, H, G · E: B, C, G · F: C, G · G: D, E, F · H: D; xuất phát A, đích G",
      "output": "Thứ tự thăm: A, B, C, D, E, F, H, G\nKhoảng cách từ A: A=0, B=1, C=1, D=2, E=2, F=2, G=3, H=3\nĐường ngắn nhất A → G: A → B → D → G (3 cạnh)\nSố lần xét cạnh kề: 20",
      "problem": "Trên bản đồ trường 8 địa điểm, 10 con đường của nút 5.1, chạy BFS từ Cổng A (xét hàng xóm theo đúng thứ tự trong danh sách kề). Ghi thứ tự thăm, khoảng cách (số cạnh) từ A tới mọi địa điểm, và đường đi ngắn nhất từ A tới Nhà thi đấu G.",
      "proof": "Bất biến: hàng đợi luôn chứa các đỉnh có khoảng cách bằng k hoặc k + 1, với mọi đỉnh khoảng cách k đứng trước mọi đỉnh khoảng cách k + 1 — vì đỉnh mới phát hiện từ một đỉnh khoảng cách k nhận khoảng cách k + 1 và xếp vào cuối hàng. Do đó đỉnh rời hàng đợi theo khoảng cách tăng dần, và lần đầu một đỉnh được phát hiện cũng là qua đường ngắn nhất: mọi đường khác tới nó phải đi qua một đỉnh có khoảng cách ít nhất bằng cha của nó, nên không thể ngắn hơn. Áp vào G: G được phát hiện từ D (khoảng cách 2) nên dist[G] = 3 là tối ưu; quả thật G không kề đỉnh nào ở lớp 0 hay lớp 1 nên không có đường 1 hay 2 cạnh.",
      "pseudo": "hàng_đợi ← [A]; dist[A] ← 0; cha[A] ← trống; đánh dấu A đã thăm\nTRONG KHI hàng_đợi không rỗng:\n    u ← lấy đỉnh đầu hàng_đợi ra\n    VỚI mỗi hàng xóm v của u (theo thứ tự danh sách kề):\n        NẾU v chưa thăm:\n            đánh dấu v đã thăm\n            dist[v] ← dist[u] + 1; cha[v] ← u\n            thêm v vào cuối hàng_đợi\nTRUY VẾT từ G theo cha về A rồi đảo ngược để được đường đi",
      "python": "ke = {\n    \"A\": [\"B\", \"C\"],\n    \"B\": [\"A\", \"D\", \"E\"],\n    \"C\": [\"A\", \"E\", \"F\"],\n    \"D\": [\"B\", \"H\", \"G\"],\n    \"E\": [\"B\", \"C\", \"G\"],\n    \"F\": [\"C\", \"G\"],\n    \"G\": [\"D\", \"E\", \"F\"],\n    \"H\": [\"D\"],\n}\n\nhang_doi = [\"A\"]\ndist = {\"A\": 0}\ncha = {\"A\": None}\nthu_tu_tham = []\nso_lan_xét = 0\n\nwhile hang_doi:\n    u = hang_doi.pop(0)\n    thu_tu_tham.append(u)\n    for v in ke[u]:\n        so_lan_xét = so_lan_xét + 1\n        if v not in dist:\n            dist[v] = dist[u] + 1\n            cha[v] = u\n            hang_doi.append(v)\n\nduong_di = []\ndinh = \"G\"\nwhile dinh is not None:\n    duong_di.append(dinh)\n    dinh = cha[dinh]\nduong_di.reverse()\n\nprint(\"Thứ tự thăm:\", \", \".join(thu_tu_tham))\nprint(\"Khoảng cách từ A:\", \", \".join(d + \"=\" + str(dist[d]) for d in ke))\nprint(\"Đường ngắn nhất A → G:\", \" → \".join(duong_di), \"(\" + str(dist[\"G\"]) + \" cạnh)\")\nprint(\"Số lần xét cạnh kề:\", so_lan_xét)",
      "scratch": "// Danh sách [hang_doi v] làm hàng đợi, [da_tham v] ghi đỉnh đã thăm\nkhi bấm cờ xanh\nxóa tất cả khỏi [hang_doi v]\nthêm [A] vào [hang_doi v]\nthêm [A] vào [da_tham v]\nlặp lại cho đến khi <(độ dài của [hang_doi v]) = (0)>\n    đặt [u v] thành (mục (1) của [hang_doi v])\n    xóa (1) khỏi [hang_doi v]\n    nói (kết hợp [Thăm ] (u)) trong (1) giây\n    // duyệt các hàng xóm của u trong danh sách kề đã nhập sẵn:\n    // hàng xóm nào chưa có trong [da_tham v] thì thêm vào cả hai danh sách",
      "table": {
       "head": [
        "Bước",
        "Lấy ra khỏi hàng đợi",
        "Đỉnh mới vào hàng",
        "Hàng đợi sau bước"
       ],
       "rows": [
        [
         1,
         "A (dist 0)",
         "B (1), C (1)",
         "B, C"
        ],
        [
         2,
         "B (dist 1)",
         "D (2), E (2)",
         "C, D, E"
        ],
        [
         3,
         "C (dist 1)",
         "F (2) — E đã thăm",
         "D, E, F"
        ],
        [
         4,
         "D (dist 2)",
         "H (3), G (3)",
         "E, F, H, G"
        ],
        [
         5,
         "E (dist 2)",
         "không có — B, C, G đã thăm",
         "F, H, G"
        ],
        [
         6,
         "F (dist 2)",
         "không có — C, G đã thăm",
         "H, G"
        ],
        [
         7,
         "H (dist 3)",
         "không có — D đã thăm",
         "G"
        ],
        [
         8,
         "G (dist 3)",
         "không có — D, E, F đã thăm",
         "rỗng"
        ]
       ]
      },
      "variant": "Đổi điểm xuất phát sang Sân trường C, giữ nguyên bản đồ và thứ tự danh sách kề: thứ tự thăm thành C, A, E, F, B, G, D, H và khoảng cách tới H là 4 (C → A → B → D → H). Cùng một thuật toán, chỉ đổi viên đá rơi ở đâu. Nếu một cạnh bị đóng (ví dụ D–G sửa chữa), BFS tự tìm đường vòng A → C → F → G vẫn 3 cạnh."
     },
     "scenario": "Thả một viên đá xuống ao: sóng lan thành vòng tròn, mọi điểm cách tâm 1 bước bị chạm trước, rồi mới tới các điểm cách 2 bước. BFS (Breadth-First Search — tìm kiếm theo chiều rộng) làm đúng như vậy trên đồ thị: thăm hết lớp gần rồi mới tới lớp xa, nhờ một hàng đợi ai đến trước phục vụ trước.",
     "slug": "lan-song-bfs",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "BFS trên lưới và đồ thị là dạng bài đường ngắn nhất kinh điển của Bảng A: hàng đợi, mảng khoảng cách, truy vết đường đi bằng đỉnh cha."
      },
      {
       "bang": "M1",
       "why": "Chứng minh tính tối ưu của BFS bằng lập luận lớp khoảng cách rèn tư duy bất biến và quy nạp."
      },
      {
       "bang": "D1",
       "why": "Nhân vật Scratch tìm đường trong mê cung bằng sóng lan: tô màu từng lớp ô để thấy sóng chạm đích."
      }
     ],
     "title": "Lan sóng BFS"
    },
    {
     "code": "5.3",
     "exercises": [
      {
       "hint": "A, B, D rồi H; H là ngõ cụt vì chỉ kề D đã thăm.",
       "level": "Dễ",
       "task": "Trên bản đồ bài mẫu, DFS từ A chọn hàng xóm đầu tiên chưa thăm. Ba đỉnh đầu tiên được thăm là những đỉnh nào, và đỉnh nào là ngõ cụt đầu tiên?"
      },
      {
       "hint": "C, A, B, D, H, G, E, F — từ C đi A trước vì A đứng đầu danh sách kề của C.",
       "level": "Trung bình",
       "task": "Chạy DFS từ Sân trường C, thăm toàn bộ đồ thị (không dừng ở đích nào), hàng xóm theo thứ tự danh sách kề. Ghi thứ tự thăm."
      },
      {
       "hint": "E kề cả B và C: nếu chưa đánh dấu khi vào, E có thể được thêm từ B rồi lại từ C. Đánh dấu ngay khi bước vào (khi thêm vào ngăn xếp) để mỗi đỉnh vào đúng một lần.",
       "level": "Nâng cao",
       "task": "Một bạn đánh dấu đỉnh đã thăm khi lấy ra khỏi ngăn xếp thay vì khi bước vào. Chỉ ra một tình huống trên bản đồ bài mẫu khiến một đỉnh bị xếp vào ngăn xếp hai lần, và cách sửa."
      },
      {
       "hint": "Một chuỗi dài từ A vòng qua nhiều đỉnh rồi mới tới đích, cộng một cạnh tắt A–đích mà DFS xét sau cùng. Chứng minh: mỗi đỉnh thăm một lần, mỗi cạnh xét tối đa hai lần; đỉnh tới được mà chưa thăm sẽ mâu thuẫn với việc đỉnh trước nó trên đường đi đã được xét hết hàng xóm.",
       "level": "Chuyên sâu",
       "task": "Thiết kế một đồ thị mà đường DFS tìm thấy dài gấp ít nhất 5 lần đường ngắn nhất, và chứng minh DFS vẫn thăm mọi đỉnh tới được trong thời gian O(V + E)."
      }
     ],
     "goal": "Đi sâu theo một đường tới cùng, quay lui khi gặp ngõ cụt, dùng ngăn xếp đệ quy để nhớ đường về; phân biệt rõ DFS với BFS và vì sao DFS không bảo đảm đường ngắn nhất.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.2",
      "4.5",
      "4.1"
     ],
     "misconception": {
      "right": "BFS lan theo lớp nên đường đầu tiên chạm đích là ngắn nhất theo số cạnh. DFS đi sâu nên đường tìm thấy phụ thuộc vào lựa chọn rẽ nhánh và có thể dài hơn nhiều — bài mẫu dài 6 cạnh so với tối ưu 2 cạnh.",
      "wrong": "DFS và BFS chỉ khác nhau ở thứ tự thăm, còn đường đi tìm thấy thì tốt như nhau."
     },
     "model": "dfsDeep",
     "predict": {
      "answer": 2,
      "explain": "DFS lao theo A → B → D, ghé ngõ cụt H rồi quay lui, đi tiếp D → G → E → C → F. Khi chạm F, ngăn xếp chứa A, B, D, G, E, C, F — đường dài 6 cạnh, trong khi BFS ở nút 5.2 biết đường A → C → F chỉ 2 cạnh. DFS tìm thấy đường, nhưng không hứa đường ngắn nhất.",
      "options": [
       "2 cạnh, như đường ngắn nhất A → C → F",
       "3 cạnh",
       "6 cạnh, vòng qua cả Nhà thi đấu và Thư viện"
      ],
      "q": "Từ Cổng A, DFS đi sâu trên bản đồ trường (hàng xóm xét theo thứ tự danh sách kề) để tìm Căng tin F. Đường đi mà DFS tìm thấy dài mấy cạnh?"
     },
     "sample": {
      "formula": "Ngăn xếp đệ quy luôn chứa đúng đường đi từ điểm xuất phát tới đỉnh hiện tại. Mỗi đỉnh được thăm một lần, mỗi cạnh xét tối đa hai lần nên chi phí là O(V + E) như BFS — khác nhau ở bộ nhớ chờ: hàng đợi (BFS) giữ cả một lớp, ngăn xếp (DFS) giữ một đường đi.",
      "frames": [
       {
        "caption": "Ngăn xếp đệ quy ban đầu chứa A. DFS chọn hàng xóm đầu tiên chưa thăm của A là B và đi sâu ngay, không nhìn sang C.",
        "done": [],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình A — Xuất phát ở Cổng A",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "Từ B đi D, từ D hàng xóm đầu tiên chưa thăm là H. H chỉ kề D đã thăm: ngõ cụt. Ngăn xếp lúc này: A, B, D, H.",
        "done": [
         "A",
         "B",
         "D"
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         7
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình B — Lao sâu A → B → D → H, gặp ngõ cụt",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "H"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "H bị lấy khỏi ngăn xếp (quay lui duy nhất của bài). D còn hàng xóm G chưa thăm nên đi tiếp G → E. Ngăn xếp: A, B, D, G, E.",
        "done": [
         "A",
         "B",
         "D",
         "H",
         "G"
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         4
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình C — Quay lui về D, rẽ sang G rồi E",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "G",
         "E"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "E dẫn tới C, C dẫn tới F: đích. Ngăn xếp A, B, D, G, E, C, F chính là đường đi DFS tìm thấy, dài 6 cạnh — dài gấp ba đường ngắn nhất A → C → F của BFS.",
        "done": [
         "A",
         "B",
         "D",
         "H",
         "G",
         "E"
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ],
         [
          "C",
          "E"
         ],
         [
          "C",
          "F"
         ],
         [
          "D",
          "H"
         ],
         [
          "D",
          "G"
         ],
         [
          "E",
          "G"
         ],
         [
          "F",
          "G"
         ]
        ],
        "hi": [
         5
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F",
         "G",
         "H"
        ],
        "label": "Hình Z — Chạm F sau 6 cạnh",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng trường",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Dãy lớp học",
          "x": 190,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 190,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin học",
          "x": 335,
          "y": 55
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 335,
          "y": 170
         },
         {
          "id": "F",
          "name": "Căng tin",
          "x": 335,
          "y": 285
         },
         {
          "id": "G",
          "name": "Nhà thi đấu",
          "x": 495,
          "y": 170
         },
         {
          "id": "H",
          "name": "Phòng thiết bị",
          "x": 475,
          "y": 55
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "G",
         "F"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       }
      ],
      "input": "A: B, C · B: A, D, E · C: A, E, F · D: B, H, G · E: B, C, G · F: C, G · G: D, E, F · H: D; xuất phát A, đích F",
      "output": "Thứ tự thăm: A, B, D, H, G, E, C, F\nSố lần quay lui: 1 (từ H về D)\nĐường DFS tìm thấy: A → B → D → G → E → C → F (6 cạnh)\nĐường ngắn nhất (BFS): A → C → F (2 cạnh)",
      "problem": "Trên bản đồ trường của nút 5.1, chạy DFS đệ quy từ Cổng A để tìm Căng tin F, xét hàng xóm theo đúng thứ tự danh sách kề và dừng ngay khi chạm F. Ghi thứ tự thăm, các lần quay lui, và đường đi nằm trong ngăn xếp lúc tìm thấy F. So sánh với đường ngắn nhất.",
      "proof": "Vì đỉnh được đánh dấu đã thăm ngay khi bước vào, không đỉnh nào bị thăm hai lần; vì DFS chỉ dừng rẽ nhánh khi mọi hàng xóm đã thăm, mọi đỉnh tới được từ A đều cuối cùng được thăm — nếu còn đỉnh chưa thăm mà tới được, xét đỉnh chưa thăm đầu tiên trên một đường đi từ A tới nó, đỉnh trước nó đã thăm nên DFS đã phải rẽ sang nó. Nhưng tính tối ưu thì không có: bài mẫu là phản ví dụ sống, DFS chạm F qua đường 6 cạnh trong khi tồn tại đường 2 cạnh. Thứ tự rẽ nhánh quyết định đường tìm thấy, không phải độ ngắn của đường.",
      "pseudo": "HÀM dfs(u):\n    đánh dấu u đã thăm; thêm u vào ngăn xếp; ghi thứ tự thăm\n    NẾU u là đích: DỪNG, ngăn xếp là đường đi\n    VỚI mỗi hàng xóm v của u (theo thứ tự danh sách kề):\n        NẾU v chưa thăm: dfs(v)\n    lấy u khỏi ngăn xếp   // quay lui\nGỌI dfs(A)",
      "python": "ke = {\n    \"A\": [\"B\", \"C\"],\n    \"B\": [\"A\", \"D\", \"E\"],\n    \"C\": [\"A\", \"E\", \"F\"],\n    \"D\": [\"B\", \"H\", \"G\"],\n    \"E\": [\"B\", \"C\", \"G\"],\n    \"F\": [\"C\", \"G\"],\n    \"G\": [\"D\", \"E\", \"F\"],\n    \"H\": [\"D\"],\n}\n\nthu_tu_tham = []\nngan_xep = []\nso_lan_quay_lui = 0\ntim_thay = False\n\ndef dfs(u):\n    global so_lan_quay_lui, tim_thay\n    thu_tu_tham.append(u)\n    ngan_xep.append(u)\n    if u == \"F\":\n        tim_thay = True\n        return\n    for v in ke[u]:\n        if v not in thu_tu_tham:\n            dfs(v)\n            if tim_thay:\n                return\n    ngan_xep.pop()\n    so_lan_quay_lui = so_lan_quay_lui + 1\n\ndfs(\"A\")\n\nprint(\"Thứ tự thăm:\", \", \".join(thu_tu_tham))\nprint(\"Số lần quay lui:\", so_lan_quay_lui, \"(từ H về D)\")\nprint(\"Đường DFS tìm thấy:\", \" → \".join(ngan_xep), \"(\" + str(len(ngan_xep) - 1) + \" cạnh)\")\nprint(\"Đường ngắn nhất (BFS): A → C → F (2 cạnh)\")",
      "scratch": "// Scratch không có đệ quy trực tiếp cho nhân vật; mô phỏng ngăn xếp bằng danh sách\nkhi bấm cờ xanh\nxóa tất cả khỏi [ngan_xep v]\nxóa tất cả khỏi [da_tham v]\nthêm [A] vào [ngan_xep v]\nthêm [A] vào [da_tham v]\nlặp lại cho đến khi <<(độ dài của [ngan_xep v]) = (0)> hoặc <(mục cuối của [ngan_xep v]) = [F]>>\n    đặt [u v] thành (mục cuối của [ngan_xep v])\n    // tìm hàng xóm đầu tiên của u chưa có trong [da_tham v]:\n    // có thì thêm hàng xóm đó vào cả hai danh sách (đi sâu),\n    // không có thì xóa mục cuối của [ngan_xep v] (quay lui)",
      "table": {
       "head": [
        "Sự kiện",
        "Ngăn xếp sau sự kiện",
        "Đã thăm"
       ],
       "rows": [
        [
         "Thăm A",
         "A",
         "A"
        ],
        [
         "Đi sâu A → B",
         "A, B",
         "A, B"
        ],
        [
         "Đi sâu B → D",
         "A, B, D",
         "A, B, D"
        ],
        [
         "Đi sâu D → H (ngõ cụt)",
         "A, B, D, H",
         "A, B, D, H"
        ],
        [
         "Quay lui H → D",
         "A, B, D",
         "A, B, D, H"
        ],
        [
         "Đi sâu D → G",
         "A, B, D, G",
         "A, B, D, H, G"
        ],
        [
         "Đi sâu G → E",
         "A, B, D, G, E",
         "A, B, D, H, G, E"
        ],
        [
         "Đi sâu E → C",
         "A, B, D, G, E, C",
         "A, B, D, H, G, E, C"
        ],
        [
         "Đi sâu C → F: tìm thấy đích",
         "A, B, D, G, E, C, F",
         "cả 8 đỉnh"
        ]
       ]
      },
      "variant": "Đổi đích thành Nhà thi đấu G: DFS vẫn ghé ngõ cụt H, quay lui một lần, rồi chạm G với ngăn xếp A, B, D, G — lần này đường DFS dài 3 cạnh, trùng đường ngắn nhất của BFS. DFS đôi khi may mắn tối ưu, nhưng không bao giờ hứa trước. Đổi thứ tự hàng xóm của A thành C trước B thì DFS tìm F qua A → C → E → B → D → H, quay lui, rồi D → G → F: vẫn vòng vèo."
     },
     "scenario": "Khám phá một tòa nhà lạ: em chọn một hành lang và đi tới cùng, gặp phòng cụt thì quay lại ngã rẽ gần nhất chưa thử hết. Đó là DFS (Depth-First Search — tìm kiếm theo chiều sâu). Bộ nhớ của em về các ngã rẽ đã qua chính là ngăn xếp: ngã rẽ gần nhất được nhớ trên cùng.",
     "slug": "di-sau-dfs",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "DFS đệ quy trên lưới/đồ thị là công cụ đếm vùng liên thông, tô màu bản đồ, kiểm tra tới được đích trong đề Bảng A."
      },
      {
       "bang": "M1",
       "why": "Lập luận ngăn xếp và quay lui rèn tư duy chứng minh DFS thăm đúng mọi đỉnh tới được, mỗi đỉnh một lần."
      },
      {
       "bang": "D1",
       "why": "Nhân vật Scratch khám phá mê cung bằng quy tắc đi sâu và quay lui, vẽ lại đường đã đi bằng bút vẽ."
      }
     ],
     "title": "Đi sâu DFS"
    },
    {
     "code": "5.4",
     "exercises": [
      {
       "hint": "Cả hai đều đã đạt khoảng cách thật 5; thứ tự chốt giữa các đỉnh hòa nhau chỉ đổi thứ tự xét, không đổi khoảng cách tối ưu.",
       "level": "Dễ",
       "task": "Trong bài mẫu, sau khi chốt A và B, khoảng cách tạm của C và D đều bằng 5. Vì sao chốt đỉnh nào trước cũng không đổi kết quả cuối cùng?"
      },
      {
       "hint": "Thứ tự chốt vẫn A, B, C, D, E, F nhưng E chốt ở 7 qua C; đường nhanh nhất A → C → E → F tốn 10 phút.",
       "level": "Trung bình",
       "task": "Chạy lại Dijkstra trên bản đồ bài mẫu với đoạn D–E tốn 4 phút. Ghi thứ tự chốt, khoảng cách tới F và đường nhanh nhất."
      },
      {
       "hint": "Ví dụ A → B tốn 2, A → C tốn 3, C → B tốn −2 (có hướng): Dijkstra chốt B ở 2 trước khi thấy đường A → C → B chỉ tốn 1. Đỉnh B bị chốt quá sớm vì cạnh âm nằm phía sau.",
       "level": "Nâng cao",
       "task": "Xây một đồ thị 3 đỉnh có một cạnh âm mà Dijkstra cho đáp án sai. Chỉ rõ đỉnh nào bị chốt quá sớm."
      },
      {
       "hint": "Chứng minh bằng đường thay thế rời tập đã chốt tại đỉnh chưa chốt đầu tiên, như phần chứng minh của bài mẫu. Heap lấy đỉnh dist nhỏ nhất trong O(log V) thay vì quét toàn bộ V đỉnh mỗi vòng.",
       "level": "Chuyên sâu",
       "task": "Chứng minh bất biến chốt đỉnh của Dijkstra và giải thích vì sao dùng hàng đợi ưu tiên (heap) giúp chi phí từ O(V²) xuống khoảng O((V + E) log V)."
      }
     ],
     "goal": "Tìm đường tốn ít thời gian nhất khi mỗi con đường có độ dài khác nhau: luôn chốt đỉnh có khoảng cách tạm nhỏ nhất, nới lỏng các cạnh kề, và hiểu vì sao trọng số âm phá vỡ thuật toán.",
     "grades": [
      5
     ],
     "links": [
      "5.2",
      "5.5",
      "8.4"
     ],
     "misconception": {
      "right": "Dijkstra chốt đỉnh có khoảng cách tạm nhỏ nhất và không bao giờ sửa lại. Việc chốt chỉ an toàn khi mọi trọng số không âm: một cạnh âm phía sau có thể làm đường qua đỉnh đã chốt rẻ hơn sau khi đã chốt, và thuật toán không quay lại sửa.",
      "wrong": "Dijkstra là BFS cộng thêm trọng số, và nó đúng với mọi loại trọng số, kể cả đường đi cho điểm thưởng (trọng số âm)."
     },
     "model": "dijkstra",
     "predict": {
      "answer": 1,
      "explain": "BFS chỉ đếm cạnh nên chọn đường 3 đoạn (10 phút). Cộng phút thật thì đường 4 đoạn chỉ 9 phút. Khi cạnh có trọng số khác nhau, đếm cạnh là đếm sai thứ cần tối ưu — đó là lúc cần Dijkstra.",
      "options": [
       "BFS chọn đường 4 đoạn, và đó cũng là đường nhanh hơn",
       "BFS chọn đường 3 đoạn, nhưng đường 4 đoạn mới nhanh hơn",
       "Hai đường nhanh bằng nhau"
      ],
      "q": "Từ Nhà A tới Sân bóng F: đường A → C → E → F qua 3 đoạn tốn 5 + 2 + 3 = 10 phút; đường A → B → D → E → F qua 4 đoạn tốn 2 + 3 + 1 + 3 = 9 phút. BFS đếm cạnh sẽ chọn đường nào, và đường nào thật sự nhanh hơn?"
     },
     "sample": {
      "formula": "Nới lỏng cạnh (u, v) trọng số w: nếu dist[u] + w < dist[v] thì dist[v] ← dist[u] + w và cha[v] ← u. Mỗi vòng chốt đỉnh chưa chốt có dist nhỏ nhất. Bài mẫu: 6 lần chốt, 12 lần xét cạnh kề, 7 lần cập nhật khoảng cách.",
      "frames": [
       {
        "activeEdges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ]
        ],
        "caption": "Khoảng cách tạm của A là 0, mọi nơi khác là vô cực (chưa biết đường). Chốt A, nới lỏng hai cạnh kề: B nhận 2, C nhận 5.",
        "done": [
         "A"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "A·0",
         "B·∞",
         "C·∞",
         "D·∞",
         "E·∞",
         "F·∞"
        ],
        "label": "Hình A — Chỉ biết chắc khoảng cách tại Nhà A",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "B",
          "D"
         ]
        ],
        "caption": "Đỉnh chưa chốt có khoảng cách tạm nhỏ nhất là B (2) nên B được chốt vĩnh viễn. Qua B, D nhận 2 + 3 = 5. C và D cùng bằng 5: chốt C trước theo thứ tự chữ cái.",
        "done": [
         "A",
         "B"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         2,
         3
        ],
        "items": [
         "A·0",
         "B·2",
         "C·5",
         "D·5",
         "E·∞",
         "F·∞"
        ],
        "label": "Hình B — Chốt B (2 phút), D xuất hiện với 5",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "C",
          "E"
         ],
         [
          "D",
          "E"
         ],
         [
          "D",
          "F"
         ]
        ],
        "caption": "Chốt C cho E khoảng cách tạm 5 + 2 = 7. Chốt D (5) nới lỏng D–E: 5 + 1 = 6 nhỏ hơn 7 nên E cập nhật thành 6, cha của E đổi từ C sang D; F nhận tạm 5 + 6 = 11.",
        "done": [
         "A",
         "B",
         "C",
         "D"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         4,
         5
        ],
        "items": [
         "A·0",
         "B·2",
         "C·5",
         "D·5",
         "E·6",
         "F·11"
        ],
        "label": "Hình C — E được cải thiện từ 7 xuống 6 qua D",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "E",
          "F"
         ]
        ],
        "caption": "Chốt E (6) nới lỏng E–F: 6 + 3 = 9, tốt hơn 11 qua D. Chốt F (9) và dừng. Truy vết cha F ← E ← D ← B ← A cho đường nhanh nhất 9 phút.",
        "done": [
         "A",
         "B",
         "C",
         "D",
         "E",
         "F"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         0,
         1,
         3,
         4,
         5
        ],
        "items": [
         "A·0",
         "B·2",
         "C·5",
         "D·5",
         "E·6",
         "F·9"
        ],
        "label": "Hình Z — Chốt E rồi F: 9 phút qua B, D, E",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "E",
         "F"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       }
      ],
      "input": "A: B(2), C(5) · B: A(2), D(3) · C: A(5), E(2) · D: B(3), E(1), F(6) · E: C(2), D(1), F(3) · F: D(6), E(3); xuất phát A, đích F",
      "output": "Thứ tự chốt đỉnh: A, B, C, D, E, F\nKhoảng cách từ A: A=0, B=2, C=5, D=5, E=6, F=9\nĐường nhanh nhất A → F: A → B → D → E → F (9 phút)\nSố lần xét cạnh kề: 12 · Số lần cập nhật khoảng cách: 7",
      "problem": "Bản đồ 6 địa điểm A–F, mỗi con đường ghi số phút đi bộ hai chiều: A–B 2, A–C 5, B–D 3, C–E 2, D–E 1, D–F 6, E–F 3. Dùng Dijkstra từ Nhà A, tìm thời gian nhanh nhất tới Sân bóng F và đường đi đạt thời gian đó. Khi hai đỉnh cùng khoảng cách tạm, chốt đỉnh đứng trước theo thứ tự chữ cái.",
      "proof": "Bất biến: khi một đỉnh u được chốt, dist[u] là khoảng cách thật ngắn nhất từ A. Giả sử ngược lại còn đường khác rẻ hơn tới u; đường đó phải rời khỏi tập đỉnh đã chốt tại một đỉnh x chưa chốt nào đó, với chi phí tới x ít nhất dist[x] ≥ dist[u] (vì u được chọn nhỏ nhất trong các đỉnh chưa chốt). Phần đường còn lại từ x tới u có chi phí không âm nên tổng đường thay thế ít nhất dist[u] — không rẻ hơn. Lập luận gãy ngay khi có cạnh âm, vì phần còn lại có thể kéo tổng xuống dưới dist[u]. Áp vào bài mẫu, F được chốt với 9 và mọi đường khác tới F đều tốn ít nhất 9: đường qua C tốn 10, đường thẳng D–F tốn 11.",
      "pseudo": "dist[A] ← 0; dist[mọi đỉnh khác] ← vô cực; đã_chốt ← rỗng\nLẶP:\n    u ← đỉnh chưa chốt có dist nhỏ nhất (hòa thì theo thứ tự chữ cái)\n    NẾU không còn đỉnh như vậy hoặc u là đích: DỪNG sau khi chốt u\n    chốt u\n    VỚI mỗi cạnh (u, v) trọng số w:\n        NẾU v chưa chốt và dist[u] + w < dist[v]:\n            dist[v] ← dist[u] + w; cha[v] ← u\nTRUY VẾT từ đích theo cha về A",
      "python": "ke = {\n    \"A\": [(\"B\", 2), (\"C\", 5)],\n    \"B\": [(\"A\", 2), (\"D\", 3)],\n    \"C\": [(\"A\", 5), (\"E\", 2)],\n    \"D\": [(\"B\", 3), (\"E\", 1), (\"F\", 6)],\n    \"E\": [(\"C\", 2), (\"D\", 1), (\"F\", 3)],\n    \"F\": [(\"D\", 6), (\"E\", 3)],\n}\n\ndist = {\"A\": 0}\ncha = {\"A\": None}\nda_chot = []\nso_lan_xét = 0\nso_lan_cap_nhat = 0\n\nwhile True:\n    ung_vien = [(dist[d], d) for d in dist if d not in da_chot]\n    if not ung_vien:\n        break\n    khoang_cach, u = min(ung_vien)\n    da_chot.append(u)\n    if u == \"F\":\n        break\n    for v, w in ke[u]:\n        so_lan_xét = so_lan_xét + 1\n        if v in da_chot:\n            continue\n        if v not in dist or dist[u] + w < dist[v]:\n            dist[v] = dist[u] + w\n            cha[v] = u\n            so_lan_cap_nhat = so_lan_cap_nhat + 1\n\nduong_di = []\ndinh = \"F\"\nwhile dinh is not None:\n    duong_di.append(dinh)\n    dinh = cha[dinh]\nduong_di.reverse()\n\nprint(\"Thứ tự chốt đỉnh:\", \", \".join(da_chot))\nprint(\"Khoảng cách từ A:\", \", \".join(d + \"=\" + str(dist[d]) for d in ke))\nprint(\"Đường nhanh nhất A → F:\", \" → \".join(duong_di), \"(\" + str(dist[\"F\"]) + \" phút)\")\nprint(\"Số lần xét cạnh kề:\", so_lan_xét, \"· Số lần cập nhật khoảng cách:\", so_lan_cap_nhat)",
      "scratch": "// Danh sách [dist v] song song với danh sách đỉnh A, B, C, D, E, F\nkhi bấm cờ xanh\nđặt [dist v] thành [0, 999, 999, 999, 999, 999]  // nhập sẵn từng mục\nlặp lại (6) lần\n    // quét danh sách tìm đỉnh chưa chốt có dist nhỏ nhất, ghi vào [u v]\n    // đánh dấu u đã chốt trong danh sách [da_chot v]\n    // với mỗi cạnh (u, v, w) trong danh sách cạnh đã nhập:\n    // nếu dist[u] + w nhỏ hơn dist[v] thì cập nhật mục của v trong [dist v]\nnói (kết hợp [Tới F nhanh nhất: ] (mục (6) của [dist v])) trong (2) giây",
      "table": {
       "head": [
        "Chốt đỉnh",
        "dist khi chốt",
        "Nới lỏng được gì",
        "Khoảng cách tạm còn lại"
       ],
       "rows": [
        [
         "A",
         0,
         "B ← 2, C ← 5",
         "B=2, C=5"
        ],
        [
         "B",
         2,
         "D ← 5",
         "C=5, D=5"
        ],
        [
         "C",
         5,
         "E ← 7",
         "D=5, E=7"
        ],
        [
         "D",
         5,
         "E ← 6 (tốt hơn 7), F ← 11",
         "E=6, F=11"
        ],
        [
         "E",
         6,
         "F ← 9 (tốt hơn 11)",
         "F=9"
        ],
        [
         "F",
         9,
         "đích đã chốt, dừng",
         "—"
        ]
       ]
      },
      "variant": "Đoạn D–E sửa chữa nên đi mất 4 phút thay vì 1: đường A → B → D → E → F thành 2 + 3 + 4 + 3 = 12 phút, và đường nhanh nhất chuyển sang A → C → E → F với 10 phút. Chỉ cần D–E tăng lên 2 phút là hai đường hòa nhau ở 10 phút; từ 3 phút trở lên đường qua Công viên C thắng. Dijkstra tự phát hiện điều này qua các lần nới lỏng, không cần thử mọi đường."
     },
     "scenario": "Ứng dụng chỉ đường không đếm số ngã rẽ: nó cộng số phút của từng đoạn đường. Đường qua ít ngã rẽ nhất chưa chắc nhanh nhất. Thuật toán Dijkstra (đọc là đai-xtra) giữ cho mỗi nơi một con số: thời gian nhanh nhất đã biết từ nhà tới đó, và lần lượt chốt con số nhỏ nhất còn chưa chắc chắn thành chắc chắn.",
     "slug": "duong-ngan-nhat-dijkstra",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Dijkstra trên đồ thị và lưới có chi phí là dạng bài tối ưu đường đi nâng cao của Bảng A: khoảng cách tạm, đỉnh đã chốt, truy vết cha."
      },
      {
       "bang": "M1",
       "why": "Bất biến chốt đỉnh của Dijkstra là một chứng minh tham lam mẫu mực: lựa chọn nhỏ nhất hiện tại là tối ưu toàn cục khi trọng số không âm."
      }
     ],
     "title": "Đường ngắn nhất Dijkstra"
    },
    {
     "code": "5.5",
     "exercises": [
      {
       "hint": "f(B) = 2 + 6 = 8, f(C) = 5 + 4 = 9, f(D) = 5 + 3 = 8. Sau A, mở B; sau B, D có f = 8 nhỏ hơn C nên mở D.",
       "level": "Dễ",
       "task": "Trong bài mẫu, tính f của B, C, D tại thời điểm vừa mở xong A và B. Đỉnh nào được mở tiếp theo, vì sao?"
      },
      {
       "hint": "Thành Dijkstra: mở A, B, C, D, E, F — đủ 6 đỉnh, đường vẫn 9 phút nhưng phải mở cả C.",
       "level": "Trung bình",
       "task": "Chạy A* trên bản đồ bài mẫu với h = 0 ở mọi đỉnh. Thứ tự mở đỉnh và số đỉnh đã mở thay đổi thế nào so với bài mẫu?"
      },
      {
       "hint": "A* mở A, C, E, F và trả đường 10 phút qua C. h(B) = 12 trong khi khoảng cách thật B → F chỉ 7 phút, nên hướng qua B bị phạt oan.",
       "level": "Nâng cao",
       "task": "Nhân đôi mọi h trong bài mẫu rồi chạy tay A*. Đường tìm được tốn mấy phút? Chỉ ra đỉnh mà h đã phóng đại quá khoảng cách thật."
      },
      {
       "hint": "Mỗi bước đi đổi h tối đa 1, mà cần đưa h về 0 nên cần ít nhất h bước: h là cận dưới. h càng gần khoảng cách thật, A* càng ít mở đỉnh lệch hướng; h = 0 là cận dưới yếu nhất, tức Dijkstra.",
       "level": "Chuyên sâu",
       "task": "Trên lưới ô vuông chỉ đi 4 hướng, mỗi bước tốn 1, chứng minh ước lượng Manhattan h = |x − x_đích| + |y − y_đích| không bao giờ phóng đại. Vì sao ước lượng này tốt hơn h = 0?"
      }
     ],
     "goal": "Cộng thêm ước lượng khoảng cách còn lại tới đích vào chi phí đã đi để tìm đường tối ưu mà mở ít đỉnh hơn Dijkstra; hiểu điều kiện ước lượng không được phóng đại.",
     "grades": [
      5
     ],
     "links": [
      "5.4",
      "5.6",
      "8.4"
     ],
     "misconception": {
      "right": "h chỉ được phép ước lượng thấp hơn hoặc bằng khoảng cách thật còn lại (ước lượng chấp nhận được). Phóng đại h khiến A* bỏ qua đường tốt thật: nhân đôi h trong bài mẫu cho đường 10 phút thay vì 9 phút tối ưu.",
      "wrong": "Ước lượng h càng lớn càng tốt vì càng thúc thuật toán lao về đích, và A* luôn cho đường tối ưu bất kể h."
     },
     "model": "aStar",
     "predict": {
      "answer": 1,
      "explain": "Điểm f của C là g + h = 5 + 4 = 9, bằng f của F khi F được tìm thấy qua E (9 + 0). Hòa điểm thì ưu tiên đỉnh đã đi xa hơn (g lớn hơn) nên F được mở trước C và thuật toán dừng: chỉ mở A, B, D, E, F. Đường vẫn tối ưu 9 phút.",
      "options": [
       "Vẫn 6 đỉnh, la bàn không giúp gì",
       "5 đỉnh: Công viên C không cần mở",
       "3 đỉnh: đi thẳng A → B → F"
      ],
      "q": "Trên bản đồ bài mẫu của Dijkstra, thêm ước lượng h tới Sân bóng F: h(A)=7, h(B)=6, h(C)=4, h(D)=3, h(E)=2, h(F)=0. A* sẽ mở (chốt) bao nhiêu đỉnh trước khi tới F, so với 6 đỉnh của Dijkstra?"
     },
     "sample": {
      "formula": "f(v) = g(v) + h(v): g là chi phí thật đã đi từ A tới v, h là ước lượng chi phí còn lại từ v tới đích. Điều kiện tối ưu: h(v) ≤ khoảng cách thật từ v tới đích với mọi v, và h(đích) = 0. Khi h = 0 ở mọi đỉnh, A* trở thành Dijkstra.",
      "frames": [
       {
        "activeEdges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ]
        ],
        "caption": "Mỗi đỉnh mang ước lượng phút còn lại tới F. Mọi h đều không vượt quá khoảng cách thật còn lại (thật: A=9, B=7, C=5, D=4, E=3, F=0) nên ước lượng chấp nhận được.",
        "done": [],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "A·h7",
         "B·h6",
         "C·h4",
         "D·h3",
         "E·h2",
         "F·h0"
        ],
        "label": "Hình A — La bàn h chỉ về Sân bóng F",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "B",
          "D"
         ]
        ],
        "caption": "Mở A (f = 0 + 7 = 7): B có f = 2 + 6 = 8, C có f = 5 + 4 = 9. Mở B: D nhận g = 5, f = 5 + 3 = 8, nhỏ hơn f của C nên D được mở trước C — Dijkstra thì mở C trước D vì chỉ nhìn g.",
        "done": [
         "A",
         "B"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         3
        ],
        "items": [
         "A·g0",
         "B·g2",
         "C·f9",
         "D·f8",
         "E",
         "F"
        ],
        "label": "Hình B — Mở A rồi B: D hứa hẹn hơn C",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "activeEdges": [
         [
          "D",
          "E"
         ],
         [
          "D",
          "F"
         ],
         [
          "E",
          "F"
         ]
        ],
        "caption": "Mở D: E nhận g = 6 (f = 8), F nhận tạm g = 11 (f = 11). Mở E: F cải thiện thành g = 9, f = 9. Lúc này C và F cùng f = 9; hòa thì ưu tiên g lớn hơn nên F (g = 9) thắng C (g = 5).",
        "done": [
         "A",
         "B",
         "D",
         "E"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         2,
         5
        ],
        "items": [
         "A·g0",
         "B·g2",
         "C·f9",
         "D·g5",
         "E·g6",
         "F·f9"
        ],
        "label": "Hình C — Mở D rồi E: F xuất hiện với f = 9",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "Đường A → B → D → E → F tốn 9 phút, tối ưu như Dijkstra, nhưng chỉ mở 5 đỉnh thay vì 6: la bàn giúp bỏ qua Công viên C, hướng trông lệch đích. Bản đồ càng lớn, số đỉnh bỏ qua được càng nhiều.",
        "done": [
         "A",
         "B",
         "D",
         "E",
         "F"
        ],
        "edges": [
         [
          "A",
          "B",
          2
         ],
         [
          "A",
          "C",
          5
         ],
         [
          "B",
          "D",
          3
         ],
         [
          "C",
          "E",
          2
         ],
         [
          "D",
          "E",
          1
         ],
         [
          "D",
          "F",
          6
         ],
         [
          "E",
          "F",
          3
         ]
        ],
        "hi": [
         0,
         1,
         3,
         4,
         5
        ],
        "items": [
         "A·g0",
         "B·g2",
         "C·chưa mở",
         "D·g5",
         "E·g6",
         "F·g9"
        ],
        "label": "Hình Z — Tới F mà không cần mở C",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Nhà",
          "x": 60,
          "y": 170
         },
         {
          "id": "B",
          "name": "Chợ",
          "x": 200,
          "y": 60
         },
         {
          "id": "C",
          "name": "Công viên",
          "x": 200,
          "y": 280
         },
         {
          "id": "D",
          "name": "Trường học",
          "x": 360,
          "y": 60
         },
         {
          "id": "E",
          "name": "Thư viện",
          "x": 360,
          "y": 280
         },
         {
          "id": "F",
          "name": "Sân bóng",
          "x": 515,
          "y": 170
         }
        ],
        "path": [
         "A",
         "B",
         "D",
         "E",
         "F"
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       }
      ],
      "input": "cạnh như nút 5.4; h = {A:7, B:6, C:4, D:3, E:2, F:0}; xuất phát A, đích F",
      "output": "Thứ tự mở đỉnh: A, B, D, E, F\nĐường nhanh nhất A → F: A → B → D → E → F (9 phút)\nSố đỉnh đã mở: 5 (Dijkstra mở 6)\nSố lần xét cạnh kề: 10 · Số lần cập nhật khoảng cách: 6",
      "problem": "Dùng lại bản đồ 6 địa điểm của nút 5.4 (A–B 2, A–C 5, B–D 3, C–E 2, D–E 1, D–F 6, E–F 3 phút) và thêm ước lượng phút còn lại tới Sân bóng F theo đường chim bay: h(A)=7, h(B)=6, h(C)=4, h(D)=3, h(E)=2, h(F)=0. Chạy A* từ A: mỗi vòng mở đỉnh chưa mở có f = g + h nhỏ nhất, hòa f thì ưu tiên g lớn hơn. Ghi thứ tự mở đỉnh, đường đi và so sánh với Dijkstra.",
      "proof": "Vì h không phóng đại, f(v) = g(v) + h(v) không bao giờ vượt quá chi phí của đường tối ưu đi qua v; nói cách khác f là cận dưới của mọi đường hoàn chỉnh qua v. Khi đích F được mở, f(F) = g(F) + 0 là chi phí thật của đường đã tìm, và mọi đỉnh chưa mở đều có f ít nhất bằng f(F) (F được chọn nhỏ nhất, hòa thì g lớn hơn), nên không đường nào qua các đỉnh đó rẻ hơn g(F). Vậy đường của A* tối ưu. Nếu h phóng đại, f không còn là cận dưới và lập luận sụp đổ: nhân đôi h trong bài mẫu, A* mở A, C, E, F và trả đường 10 phút, bỏ mất đường 9 phút qua B và D.",
      "pseudo": "g[A] ← 0; đã_mở ← rỗng\nLẶP:\n    u ← đỉnh chưa mở có f = g + h nhỏ nhất (hòa f thì g lớn hơn)\n    mở u; NẾU u là đích: DỪNG\n    VỚI mỗi cạnh (u, v) trọng số w:\n        NẾU v chưa mở và g[u] + w < g[v]:\n            g[v] ← g[u] + w; cha[v] ← u\nTRUY VẾT từ đích theo cha về A",
      "python": "ke = {\n    \"A\": [(\"B\", 2), (\"C\", 5)],\n    \"B\": [(\"A\", 2), (\"D\", 3)],\n    \"C\": [(\"A\", 5), (\"E\", 2)],\n    \"D\": [(\"B\", 3), (\"E\", 1), (\"F\", 6)],\n    \"E\": [(\"C\", 2), (\"D\", 1), (\"F\", 3)],\n    \"F\": [(\"D\", 6), (\"E\", 3)],\n}\nh = {\"A\": 7, \"B\": 6, \"C\": 4, \"D\": 3, \"E\": 2, \"F\": 0}\n\ng = {\"A\": 0}\ncha = {\"A\": None}\nda_mo = []\nso_lan_xét = 0\nso_lan_cap_nhat = 0\n\nwhile True:\n    ung_vien = [(g[d] + h[d], -g[d], d) for d in g if d not in da_mo]\n    if not ung_vien:\n        break\n    f, am_g, u = min(ung_vien)\n    da_mo.append(u)\n    if u == \"F\":\n        break\n    for v, w in ke[u]:\n        so_lan_xét = so_lan_xét + 1\n        if v in da_mo:\n            continue\n        if v not in g or g[u] + w < g[v]:\n            g[v] = g[u] + w\n            cha[v] = u\n            so_lan_cap_nhat = so_lan_cap_nhat + 1\n\nduong_di = []\ndinh = \"F\"\nwhile dinh is not None:\n    duong_di.append(dinh)\n    dinh = cha[dinh]\nduong_di.reverse()\n\nprint(\"Thứ tự mở đỉnh:\", \", \".join(da_mo))\nprint(\"Đường nhanh nhất A → F:\", \" → \".join(duong_di), \"(\" + str(g[\"F\"]) + \" phút)\")\nprint(\"Số đỉnh đã mở:\", len(da_mo), \"(Dijkstra mở 6)\")\nprint(\"Số lần xét cạnh kề:\", so_lan_xét, \"· Số lần cập nhật khoảng cách:\", so_lan_cap_nhat)",
      "scratch": "// Như Dijkstra nhưng thứ tự mở đỉnh theo f = g + h thay vì chỉ g\nkhi bấm cờ xanh\nđặt [g v] thành [0, 999, 999, 999, 999, 999]  // nhập sẵn từng mục\nđặt [h v] thành [7, 6, 4, 3, 2, 0]            // la bàn nhập sẵn\nlặp lại cho đến khi <mục (6) của [da_mo v] = [1]>\n    // quét tìm đỉnh chưa mở có (g + h) nhỏ nhất, hòa thì g lớn hơn\n    // đánh dấu đỉnh đó đã mở, nới lỏng các cạnh kề như Dijkstra\nnói (kết hợp [Tới F nhanh nhất: ] (mục (6) của [g v])) trong (2) giây",
      "table": {
       "head": [
        "Mở đỉnh",
        "g",
        "h",
        "f = g + h",
        "Cập nhật sau khi mở"
       ],
       "rows": [
        [
         "A",
         0,
         7,
         7,
         "B: g=2, f=8 · C: g=5, f=9"
        ],
        [
         "B",
         2,
         6,
         8,
         "D: g=5, f=8"
        ],
        [
         "D",
         5,
         3,
         8,
         "E: g=6, f=8 · F: g=11, f=11"
        ],
        [
         "E",
         6,
         2,
         8,
         "F: g=9, f=9 (tốt hơn 11)"
        ],
        [
         "F",
         9,
         0,
         9,
         "đích: dừng. C (f=9, g=5) không cần mở"
        ]
       ]
      },
      "variant": "Tắt la bàn (h = 0 mọi đỉnh): A* mở cả 6 đỉnh đúng như Dijkstra. Nhân đôi la bàn (h gấp đôi): A* chỉ mở 4 đỉnh A, C, E, F nhưng trả đường A → C → E → F tốn 10 phút — nhanh hơn mà sai đáp án tối ưu, vì h(B) = 12 đã phóng đại quá khoảng cách thật 7. La bàn tốt là la bàn không bao giờ hứa quá sự thật."
     },
     "scenario": "Người dẫn đường giỏi không chỉ nhớ đã đi bao xa, mà còn ước lượng còn bao xa nữa mới tới đích, rồi ưu tiên hướng trông hứa hẹn nhất. A* (đọc là a-sao) là Dijkstra cộng một chiếc la bàn: mỗi đỉnh được chấm điểm f = g + h, trong đó g là phút đã đi thật, h là phút ước lượng còn lại.",
     "slug": "dan-duong-a-star",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "A* trên lưới với ước lượng Manhattan là kỹ thuật tìm đường nâng cao cho bài toán nhân vật di chuyển có đích trong đề Bảng A."
      },
      {
       "bang": "M1",
       "why": "Điều kiện h không phóng đại và chứng minh tối ưu của A* rèn tư duy chặn dưới: ước lượng là một cận dưới của đáp án thật."
      }
     ],
     "title": "Dẫn đường A*"
    },
    {
     "code": "5.6",
     "exercises": [
      {
       "hint": "Đọc bảng lớp sóng: (0,1) lớp 1, (2,1) lớp 3, (2,3) lớp 5, (3,5) lớp 8.",
       "level": "Dễ",
       "task": "Trên mê cung bài mẫu, ghi khoảng cách sóng (số bước từ S) của các ô (0,1), (2,1), (2,3) và (3,5)."
      },
      {
       "hint": "12 bước; nửa phải đi vòng phía trên: (2,3) → (1,3) → (1,4) → (1,5) → (2,5) → (3,5) → (4,5) → (4,6).",
       "level": "Trung bình",
       "task": "Bịt ô (3,4) thành tường rồi chạy lại BFS bằng tay hoặc bằng chương trình bài mẫu đã sửa. Đường thoát ngắn nhất nay dài bao nhiêu bước, đi qua những ô nào ở nửa phải?"
      },
      {
       "hint": "DFS chui vào nhánh vòng phía trên (1,3) → (1,4) → (1,5), ghé ngõ cụt (0,5) → (0,6), quay lui 2 lần rồi mới xuống (2,5) → (3,5) → (4,5) → G: đường trong ngăn xếp dài 12 bước. BFS lan theo lớp nên lần đầu chạm G là tối ưu 10 bước; DFS chỉ bảo đảm tìm thấy đường nếu có.",
       "level": "Nâng cao",
       "task": "So sánh BFS và DFS trên mê cung bài mẫu: DFS đi sâu xét hướng theo thứ tự phải, lên, xuống, trái sẽ chạm G qua đường dài bao nhiêu bước, quay lui mấy lần? Vì sao BFS vẫn là lựa chọn đúng khi cần đường ngắn nhất?"
      },
      {
       "hint": "Dựng tường buộc sóng đi vòng xuống rồi quay lên: mỗi lần đi ngược hướng đích cộng 2 bước so với giới hạn dưới. Bảng lớp sóng là chứng minh vì mọi ô được ghi đúng lớp khoảng cách đầu tiên bị chạm.",
       "level": "Chuyên sâu",
       "task": "Thiết kế một mê cung 7×5 mà đường thoát ngắn nhất dài hơn giới hạn dưới Manhattan ít nhất 6 bước, và chứng minh con số đó bằng bảng lớp sóng BFS."
      }
     ],
     "goal": "Biến mê cung thành đồ thị (ô trống là đỉnh, ô kề nhau là cạnh) và dùng sóng BFS để tìm đường thoát ngắn nhất, kể cả khi mê cung có ngõ cụt và đường vòng.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "5.2",
      "5.3",
      "4.5"
     ],
     "misconception": {
      "right": "Bám tường có thể thoát được một số mê cung nhưng đường đi thường vòng vèo qua nhiều ngõ cụt và có mê cung khiến nó quay vòng mãi. Sóng BFS xét mọi khả năng theo lớp khoảng cách nên luôn tìm đường ngắn nhất nếu có đường, và kết luận chắc chắn không có đường nếu sóng phủ hết mà không chạm đích.",
      "wrong": "Cứ bám theo một bức tường (quy tắc bàn tay phải) là luôn thoát mê cung bằng đường ngắn nhất."
     },
     "model": "mazeEscape",
     "predict": {
      "answer": 1,
      "explain": "Chỉ riêng việc đi từ cột 0 tới cột 6 cần 6 bước sang phải và từ hàng 0 xuống hàng 4 cần 4 bước xuống: ít nhất 10 bước. Sóng BFS tìm được đường đúng 10 bước nên đó là tối ưu — không đường nào ngắn hơn giới hạn dưới này.",
      "options": [
       "8 bước",
       "10 bước",
       "12 bước"
      ],
      "q": "Mê cung 7 cột × 5 hàng trong bài mẫu: ô xuất phát S ở góc trên-trái, ô đích G ở góc dưới-phải. Đường thoát ngắn nhất dài bao nhiêu bước?"
     },
     "sample": {
      "formula": "Mỗi ô trống là một đỉnh, hai ô kề nhau là một cạnh tốn 1 bước, nên đường thoát ngắn nhất là khoảng cách BFS từ S tới G. Giới hạn dưới Manhattan: |hàng_G − hàng_S| + |cột_G − cột_S| = 4 + 6 = 10 bước; sóng chạm đích đúng ở lớp 10 nên đường tìm được là tối ưu.",
      "frames": [
       {
        "caption": "17 ô trống (kể cả S và G), 18 ô tường. Mỗi ô trống là một đỉnh; cạnh nối hai ô trống kề nhau theo 4 hướng. Sóng bắt đầu tại S với khoảng cách 0.",
        "goal": [
         4,
         6
        ],
        "grid": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "hi": [],
        "items": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "label": "Hình A — Mê cung 7×5, xuất phát ở góc trên-trái",
        "start": [
         0,
         0
        ],
        "type": "maze",
        "visited": [
         [
          0,
          0,
          0
         ]
        ]
       },
       {
        "caption": "Lớp 1: (0,1). Lớp 2: (1,1). Lớp 3: (2,1). Hành lang hẹp ở phía trái buộc sóng đi theo một đường duy nhất lúc đầu; tường chặn mọi lối tắt.",
        "goal": [
         4,
         6
        ],
        "grid": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "hi": [],
        "items": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "label": "Hình B — Sóng lan tới lớp 3",
        "start": [
         0,
         0
        ],
        "type": "maze",
        "visited": [
         [
          0,
          0,
          0
         ],
         [
          0,
          1,
          1
         ],
         [
          1,
          1,
          2
         ],
         [
          2,
          1,
          3
         ]
        ]
       },
       {
        "caption": "Lớp 4: (2,2), lớp 5: (2,3), lớp 6 gồm (3,3) đi xuống và (1,3) đi lên. Nhánh lên là đường vòng dài hơn; sóng vẫn lan cả hai vì chưa biết nhánh nào tới đích trước — nhưng lớp khoảng cách bảo đảm nhánh nào chạm đích trước cũng là ngắn nhất.",
        "goal": [
         4,
         6
        ],
        "grid": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "hi": [],
        "items": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "label": "Hình C — Sóng tới lớp 6, rẽ hai nhánh",
        "start": [
         0,
         0
        ],
        "type": "maze",
        "visited": [
         [
          0,
          0,
          0
         ],
         [
          0,
          1,
          1
         ],
         [
          1,
          1,
          2
         ],
         [
          2,
          1,
          3
         ],
         [
          2,
          2,
          4
         ],
         [
          2,
          3,
          5
         ],
         [
          3,
          3,
          6
         ],
         [
          1,
          3,
          6
         ]
        ]
       },
       {
        "caption": "Lớp 7: (3,4), (1,4). Lớp 8: (3,5), (1,5). Lớp 9: (4,5), (2,5), (0,5). Từ (4,5) sóng chạm G (4,6) ở lớp 10 và dừng ngay: 13 ô đã lấy ra khỏi hàng đợi, 16 ô đã phát hiện. Truy vết cha cho đường thoát 10 bước, bằng đúng giới hạn dưới Manhattan 6 + 4.",
        "goal": [
         4,
         6
        ],
        "grid": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "hi": [],
        "items": [
         "S.###..",
         "#.#...#",
         "#...#.#",
         "###...#",
         "#####.G"
        ],
        "label": "Hình Z — Sóng chạm đích ở lớp 10",
        "path": [
         [
          0,
          0
         ],
         [
          0,
          1
         ],
         [
          1,
          1
         ],
         [
          2,
          1
         ],
         [
          2,
          2
         ],
         [
          2,
          3
         ],
         [
          3,
          3
         ],
         [
          3,
          4
         ],
         [
          3,
          5
         ],
         [
          4,
          5
         ],
         [
          4,
          6
         ]
        ],
        "start": [
         0,
         0
        ],
        "type": "maze",
        "visited": [
         [
          0,
          0,
          0
         ],
         [
          0,
          1,
          1
         ],
         [
          1,
          1,
          2
         ],
         [
          2,
          1,
          3
         ],
         [
          2,
          2,
          4
         ],
         [
          2,
          3,
          5
         ],
         [
          3,
          3,
          6
         ],
         [
          1,
          3,
          6
         ],
         [
          3,
          4,
          7
         ],
         [
          1,
          4,
          7
         ],
         [
          3,
          5,
          8
         ],
         [
          1,
          5,
          8
         ],
         [
          4,
          5,
          9
         ],
         [
          2,
          5,
          9
         ],
         [
          0,
          5,
          9
         ],
         [
          4,
          6,
          10
         ]
        ]
       }
      ],
      "input": "S.###..\n#.#...#\n#...#.#\n###...#\n#####.G",
      "output": "Đường thoát ngắn nhất: (0,0) → (0,1) → (1,1) → (2,1) → (2,2) → (2,3) → (3,3) → (3,4) → (3,5) → (4,5) → (4,6)\nSố bước: 10\nSố ô đã lấy ra khỏi hàng đợi: 13 · Số ô đã phát hiện: 16",
      "problem": "Mê cung 7 cột × 5 hàng dưới đây: S là ô xuất phát (hàng 0, cột 0), G là ô đích (hàng 4, cột 6), # là tường, dấu chấm là ô trống. Chỉ đi 4 hướng phải, xuống, trái, lên (xét theo đúng thứ tự này), mỗi bước sang ô kề tốn 1. Dùng BFS tìm đường thoát ngắn nhất và số bước của nó.",
      "proof": "BFS lan theo lớp khoảng cách tăng dần (nút 5.2): mọi ô ở lớp k bị chạm trước mọi ô ở lớp k + 1, nên lần đầu sóng chạm G cũng là qua đường ít bước nhất. Độc lập với BFS, mọi đường đi từ (0,0) tới (4,6) cần ít nhất 6 bước sang phải ròng và 4 bước xuống ròng, tức ít nhất 10 bước; đường BFS tìm được dài đúng 10 bước nên không thể cải thiện. Nếu sóng phủ hết mọi ô trống mà không chạm G thì G nằm ở vùng tách biệt bởi tường và chắc chắn không có đường thoát.",
      "pseudo": "hàng_đợi ← [(0,0)]; dist[(0,0)] ← 0; cha[(0,0)] ← trống\nTRONG KHI hàng_đợi không rỗng:\n    (r, c) ← lấy ô đầu hàng_đợi ra\n    VỚI mỗi hướng trong [phải, xuống, trái, lên]:\n        ô kề (nr, nc) theo hướng đó\n        NẾU ô kề trong mê cung, không phải tường, chưa có dist:\n            dist[(nr,nc)] ← dist[(r,c)] + 1; cha[(nr,nc)] ← (r,c)\n            thêm (nr,nc) vào cuối hàng_đợi\n            NẾU ô kề là G: DỪNG, truy vết cha về S",
      "python": "me_cung = [\n    \"S.###..\",\n    \"#.#...#\",\n    \"#...#.#\",\n    \"###...#\",\n    \"#####.G\",\n]\nso_hang = len(me_cung)\nso_cột = len(me_cung[0])\nbat_dau = (0, 0)\ndich = (4, 6)\nhuong = [(0, 1), (1, 0), (0, -1), (-1, 0)]  # phải, xuống, trái, lên\n\nhang_doi = [bat_dau]\ndist = {bat_dau: 0}\ncha = {bat_dau: None}\nso_o_da_lay_ra = 0\ntim_thay = False\n\nwhile hang_doi and not tim_thay:\n    r, c = hang_doi.pop(0)\n    so_o_da_lay_ra = so_o_da_lay_ra + 1\n    for dr, dc in huong:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < so_hang and 0 <= nc < so_cột:\n            if me_cung[nr][nc] != \"#\" and (nr, nc) not in dist:\n                dist[(nr, nc)] = dist[(r, c)] + 1\n                cha[(nr, nc)] = (r, c)\n                hang_doi.append((nr, nc))\n                if (nr, nc) == dich:\n                    tim_thay = True\n                    break\n\nduong_di = []\no = dich\nwhile o is not None:\n    duong_di.append(o)\n    o = cha[o]\nduong_di.reverse()\n\nprint(\"Đường thoát ngắn nhất:\", \" → \".join(\"({},{})\".format(o[0], o[1]) for o in duong_di))\nprint(\"Số bước:\", dist[dich])\nprint(\"Số ô đã lấy ra khỏi hàng đợi:\", so_o_da_lay_ra, \"· Số ô đã phát hiện:\", len(dist))",
      "scratch": "// Lưới mê cung lưu trong danh sách [me_cung v], mỗi mục là một hàng chữ\nkhi bấm cờ xanh\nxóa tất cả khỏi [hang_doi v]\nthêm [0,0] vào [hang_doi v]\n// danh sách [dist v] ghi khoảng cách từng ô, ô chưa thăm ghi -1\nlặp lại cho đến khi <[hang_doi v] chứa [4,6]>\n    đặt [o v] thành (mục (1) của [hang_doi v])\n    xóa (1) khỏi [hang_doi v]\n    // xét 4 ô kề của ô hiện tại theo thứ tự phải, xuống, trái, lên:\n    // ô kề không phải tường và chưa có dist thì ghi dist + 1,\n    // ghi ô cha và thêm vào cuối [hang_doi v]\nnói [Đã tìm thấy đường thoát!] trong (2) giây",
      "table": {
       "head": [
        "Lớp sóng",
        "Ô bị chạm ở lớp này",
        "Ghi chú"
       ],
       "rows": [
        [
         0,
         "(0,0) S",
         "xuất phát"
        ],
        [
         1,
         "(0,1)",
         ""
        ],
        [
         2,
         "(1,1)",
         ""
        ],
        [
         3,
         "(2,1)",
         ""
        ],
        [
         4,
         "(2,2)",
         ""
        ],
        [
         5,
         "(2,3)",
         "ngã rẽ lên/xuống"
        ],
        [
         6,
         "(3,3), (1,3)",
         "hai nhánh"
        ],
        [
         7,
         "(3,4), (1,4)",
         ""
        ],
        [
         8,
         "(3,5), (1,5)",
         ""
        ],
        [
         9,
         "(4,5), (2,5), (0,5)",
         "nhánh trên là đường vòng"
        ],
        [
         10,
         "(4,6) G",
         "chạm đích, dừng sóng"
        ]
       ]
      },
      "variant": "Bịt ô (3,4) thành tường: nhánh dưới bị cắt, sóng buộc đi đường vòng phía trên (2,3) → (1,3) → (1,4) → (1,5) → (2,5) → (3,5) → (4,5) → G và đường thoát dài thành 12 bước. Bịt tiếp ô (2,3) thì sóng không bao giờ qua được nửa phải của mê cung: BFS phủ hết vùng tới được rồi kết luận chắc chắn không có đường thoát, thay vì đi mò mãi."
     },
     "scenario": "Mê cung trông như trò chơi, nhưng với máy tính nó là một đồ thị trá hình: mỗi ô trống là một đỉnh, hai ô trống kề nhau nối bằng một cạnh. Thả sóng BFS từ ô xuất phát, sóng chạm ô đích ở lớp nào thì đường thoát ngắn nhất dài đúng lớp đó — không cần thử mò từng ngõ cụt.",
     "slug": "me-cung-thoat-hiem",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "BFS trên lưới mê cung là dạng bài kinh điển nhất của Bảng A: đọc lưới, hàng đợi tọa độ, mảng khoảng cách và truy vết đường đi."
      },
      {
       "bang": "M1",
       "why": "Giới hạn dưới Manhattan và lập luận lớp sóng rèn chứng minh tối ưu: đường tìm được bằng giới hạn dưới thì không cần chứng minh thêm."
      },
      {
       "bang": "D1",
       "why": "Trò chơi mê cung Scratch: nhân vật tự tìm đường bằng sóng lan tô màu từng lớp ô, thay vì người chơi điều khiển mò."
      }
     ],
     "title": "Mê cung thoát hiểm"
    },
    {
     "code": "5.7",
     "exercises": [
      {
       "hint": "Cây n điểm có n − 1 cạnh: 7 điểm là 6 cạnh, 8 điểm là 7 cạnh.",
       "level": "Dễ",
       "task": "Một mạng cây khung nối 7 điểm không tạo vòng thì có bao nhiêu cạnh? Nếu thêm một điểm thứ tám và nối điểm mới bằng đúng một cạnh, mạng mới có bao nhiêu cạnh?"
      },
      {
       "hint": "Lấy W–X, X–Y; W–Y tạo vòng nên bỏ qua; lấy Y–Z. Tổng 1 + 2 + 4 = 7 m.",
       "level": "Trung bình",
       "task": "Bốn điểm W, X, Y, Z có các đoạn: W–X 1 m, X–Y 2 m, W–Y 3 m, Y–Z 4 m, X–Z 6 m. Chạy Kruskal bằng tay: đoạn nào bị bỏ qua, tổng dây nhỏ nhất là bao nhiêu?"
      },
      {
       "hint": "Thứ tự xét đổi: D–F (10 m) được xét trước E–F (11 m) và nối F vào nhóm chính. Tổng 2 + 3 + 4 + 5 + 10 = 24 m.",
       "level": "Nâng cao",
       "task": "Trong bài mẫu, nếu đoạn E–F dài 11 m thay vì 8 m (các đoạn khác giữ nguyên), Kruskal chọn những đoạn nào và tổng dây là bao nhiêu? Vì sao đoạn D–F (10 m) lúc này được lấy?"
      },
      {
       "hint": "Dùng từ điển cha như chương trình mẫu; đếm số cạnh đã chọn và so với n − 1 trước khi kết luận.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python đọc số điểm n và danh sách cạnh (độ dài, đầu 1, đầu 2), chạy Kruskal in các cạnh đã chọn và tổng độ dài; nếu chọn được ít hơn n − 1 cạnh thì in «Không nối được hết». Thử với bài mẫu và với trường hợp xóa cả ba cạnh tới F."
      }
     ],
     "goal": "Hiểu cây khung nhỏ nhất: nối mọi điểm thành một mạng liên thông, không tạo vòng, với tổng độ dài nhỏ nhất. Dùng thuật toán Kruskal: xét các cạnh từ ngắn tới dài, chỉ lấy cạnh nối hai nhóm đang tách rời.",
     "grades": [
      5
     ],
     "links": [
      "5.1",
      "5.4",
      "6.1"
     ],
     "misconception": {
      "right": "5 đoạn ngắn nhất trong bài mẫu dài 2, 3, 4, 5, 6 m (tổng 20 m) nhưng đoạn 6 m B–D khép vòng B–C–D–B, còn Cổng trường F vẫn bị cô lập. Kruskal lấy cạnh ngắn trước nhưng bỏ qua cạnh nào tạo vòng, nên phải lấy đoạn E–F dài 8 m để nối F vào mạng: tổng đúng là 22 m.",
      "wrong": "Cứ lấy 5 đoạn dây ngắn nhất trong danh sách là được mạng rẻ nhất."
     },
     "model": "kruskalMst",
     "predict": {
      "answer": 0,
      "explain": "Một cây có n điểm thì có đúng n − 1 cạnh: 6 − 1 = 5 đoạn. Ít hơn 5 đoạn thì chắc chắn còn điểm bị tách rời; nhiều hơn 5 đoạn mà vẫn liên thông thì chắc chắn có vòng, và bỏ một cạnh trong vòng vẫn liên thông mà lại rẻ hơn.",
      "options": [
       "5 đoạn dây",
       "6 đoạn dây",
       "10 đoạn dây"
      ],
      "q": "Muốn nối 6 điểm thành một mạng liên thông mà không tạo vòng thừa, cần đúng bao nhiêu đoạn dây?"
     },
     "sample": {
      "formula": "Cây khung của n điểm có đúng n − 1 cạnh: 6 − 1 = 5 đoạn. Tổng dây nhỏ nhất = 2 + 3 + 4 + 5 + 8 = 22 m. Kruskal xét 7 cạnh đầu tiên trong danh sách đã sắp xếp, lấy 5 và bỏ qua 2 cạnh tạo vòng.",
      "frames": [
       {
        "caption": "Ban đầu mỗi điểm là một nhóm riêng: 6 nhóm. Kruskal sắp xếp 10 đoạn theo độ dài tăng dần: 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 m rồi xét lần lượt.",
        "edges": [
         [
          "A",
          "B",
          3
         ],
         [
          "A",
          "C",
          7
         ],
         [
          "A",
          "F",
          12
         ],
         [
          "B",
          "C",
          2
         ],
         [
          "B",
          "D",
          6
         ],
         [
          "C",
          "D",
          4
         ],
         [
          "C",
          "E",
          9
         ],
         [
          "D",
          "E",
          5
         ],
         [
          "D",
          "F",
          10
         ],
         [
          "E",
          "F",
          8
         ]
        ],
        "hi": [],
        "items": [
         "A Phòng Tin",
         "B Thư viện",
         "C Sân",
         "D Căng tin",
         "E Nhà thi đấu",
         "F Cổng"
        ],
        "label": "Hình A — Sáu điểm, mười đoạn dây có thể kéo",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Phòng Tin học",
          "x": 70,
          "y": 170
         },
         {
          "id": "B",
          "name": "Thư viện",
          "x": 205,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 205,
          "y": 275
         },
         {
          "id": "D",
          "name": "Căng tin",
          "x": 360,
          "y": 65
         },
         {
          "id": "E",
          "name": "Nhà thi đấu",
          "x": 360,
          "y": 275
         },
         {
          "id": "F",
          "name": "Cổng trường",
          "x": 505,
          "y": 170
         }
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "B–C (2 m) nối {B, C}; A–B (3 m) nối A vào thành {A, B, C}; C–D (4 m) nối D vào thành {A, B, C, D}. Ba đoạn đã lấy, còn 3 nhóm: {A, B, C, D}, {E}, {F}.",
        "edges": [
         [
          "A",
          "B",
          3
         ],
         [
          "A",
          "C",
          7
         ],
         [
          "A",
          "F",
          12
         ],
         [
          "B",
          "C",
          2
         ],
         [
          "B",
          "D",
          6
         ],
         [
          "C",
          "D",
          4
         ],
         [
          "C",
          "E",
          9
         ],
         [
          "D",
          "E",
          5
         ],
         [
          "D",
          "F",
          10
         ],
         [
          "E",
          "F",
          8
         ]
        ],
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "A Phòng Tin",
         "B Thư viện",
         "C Sân",
         "D Căng tin",
         "E Nhà thi đấu",
         "F Cổng"
        ],
        "label": "Hình B — Lấy ba đoạn ngắn nhất: 2, 3, 4 m",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Phòng Tin học",
          "x": 70,
          "y": 170
         },
         {
          "id": "B",
          "name": "Thư viện",
          "x": 205,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 205,
          "y": 275
         },
         {
          "id": "D",
          "name": "Căng tin",
          "x": 360,
          "y": 65
         },
         {
          "id": "E",
          "name": "Nhà thi đấu",
          "x": 360,
          "y": 275
         },
         {
          "id": "F",
          "name": "Cổng trường",
          "x": 505,
          "y": 170
         }
        ],
        "path": null,
        "selectedEdges": [
         [
          "B",
          "C"
         ],
         [
          "A",
          "B"
         ],
         [
          "C",
          "D"
         ]
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "D–E (5 m) nối E vào nhóm chính thành {A, B, C, D, E}. B–D (6 m) có hai đầu cùng nhóm nên tạo vòng B–C–D–B: bỏ qua. A–C (7 m) cũng hai đầu cùng nhóm: bỏ qua. Chỉ còn F đứng riêng.",
        "edges": [
         [
          "A",
          "B",
          3
         ],
         [
          "A",
          "C",
          7
         ],
         [
          "A",
          "F",
          12
         ],
         [
          "B",
          "C",
          2
         ],
         [
          "B",
          "D",
          6
         ],
         [
          "C",
          "D",
          4
         ],
         [
          "C",
          "E",
          9
         ],
         [
          "D",
          "E",
          5
         ],
         [
          "D",
          "F",
          10
         ],
         [
          "E",
          "F",
          8
         ]
        ],
        "hi": [
         0,
         1,
         2,
         3,
         4
        ],
        "items": [
         "A Phòng Tin",
         "B Thư viện",
         "C Sân",
         "D Căng tin",
         "E Nhà thi đấu",
         "F Cổng"
        ],
        "label": "Hình C — Lấy D–E (5 m), bỏ qua B–D (6 m) và A–C (7 m)",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Phòng Tin học",
          "x": 70,
          "y": 170
         },
         {
          "id": "B",
          "name": "Thư viện",
          "x": 205,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 205,
          "y": 275
         },
         {
          "id": "D",
          "name": "Căng tin",
          "x": 360,
          "y": 65
         },
         {
          "id": "E",
          "name": "Nhà thi đấu",
          "x": 360,
          "y": 275
         },
         {
          "id": "F",
          "name": "Cổng trường",
          "x": 505,
          "y": 170
         }
        ],
        "path": null,
        "rejectedEdges": [
         [
          "B",
          "D"
         ],
         [
          "A",
          "C"
         ]
        ],
        "selectedEdges": [
         [
          "B",
          "C"
         ],
         [
          "A",
          "B"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "E"
         ]
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       },
       {
        "caption": "E–F (8 m) nối điểm cuối cùng F vào mạng. Đã đủ 5 = 6 − 1 đoạn nên dừng, không cần xét C–E (9 m), D–F (10 m), A–F (12 m). Tổng dây 2 + 3 + 4 + 5 + 8 = 22 m.",
        "edges": [
         [
          "A",
          "B",
          3
         ],
         [
          "A",
          "C",
          7
         ],
         [
          "A",
          "F",
          12
         ],
         [
          "B",
          "C",
          2
         ],
         [
          "B",
          "D",
          6
         ],
         [
          "C",
          "D",
          4
         ],
         [
          "C",
          "E",
          9
         ],
         [
          "D",
          "E",
          5
         ],
         [
          "D",
          "F",
          10
         ],
         [
          "E",
          "F",
          8
         ]
        ],
        "hi": [
         0,
         1,
         2,
         3,
         4,
         5
        ],
        "items": [
         "A Phòng Tin",
         "B Thư viện",
         "C Sân",
         "D Căng tin",
         "E Nhà thi đấu",
         "F Cổng"
        ],
        "label": "Hình Z — Lấy E–F (8 m): đủ 5 đoạn, dừng lại",
        "legend": "Vàng: đang xét · Xanh: đã chốt/đã thăm · Cam: đường chọn · Đỏ đứt: bỏ qua/tắc",
        "nodes": [
         {
          "id": "A",
          "name": "Phòng Tin học",
          "x": 70,
          "y": 170
         },
         {
          "id": "B",
          "name": "Thư viện",
          "x": 205,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân trường",
          "x": 205,
          "y": 275
         },
         {
          "id": "D",
          "name": "Căng tin",
          "x": 360,
          "y": 65
         },
         {
          "id": "E",
          "name": "Nhà thi đấu",
          "x": 360,
          "y": 275
         },
         {
          "id": "F",
          "name": "Cổng trường",
          "x": 505,
          "y": 170
         }
        ],
        "path": null,
        "rejectedEdges": [
         [
          "B",
          "D"
         ],
         [
          "A",
          "C"
         ]
        ],
        "selectedEdges": [
         [
          "B",
          "C"
         ],
         [
          "A",
          "B"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "E"
         ],
         [
          "E",
          "F"
         ]
        ],
        "type": "graph",
        "viewBox": "15 10 545 330"
       }
      ],
      "input": "A-B: 3, A-C: 7, A-F: 12, B-C: 2, B-D: 6, C-D: 4, C-E: 9, D-E: 5, D-F: 10, E-F: 8 (mét)",
      "output": "Cạnh đã chọn: B-C (2 m), A-B (3 m), C-D (4 m), D-E (5 m), E-F (8 m)\nTổng dây: 22 m\nĐã xét: 7 cạnh · Bỏ qua: 2 cạnh",
      "problem": "Có 6 điểm A (Phòng Tin học), B (Thư viện), C (Sân trường), D (Căng tin), E (Nhà thi đấu), F (Cổng trường) và 10 đoạn dây có thể kéo, độ dài tính bằng mét. Hãy chọn các đoạn dây sao cho cả 6 điểm liên thông với nhau, không có vòng, và tổng độ dài nhỏ nhất. Dùng thuật toán Kruskal: xét các đoạn từ ngắn tới dài, lấy đoạn nếu hai đầu đang thuộc hai nhóm tách rời, bỏ qua nếu hai đầu đã cùng một nhóm.",
      "proof": "Mỗi cạnh Kruskal lấy đều là cạnh rẻ nhất nối hai nhóm đang tách rời. Bất kỳ mạng liên thông nào cũng phải có ít nhất một cạnh nối hai nhóm ấy, và cạnh đó không rẻ hơn cạnh Kruskal đã lấy; thay cạnh của mạng kia bằng cạnh của Kruskal không làm mạng đắt hơn và không làm mất liên thông. Lặp lại lập luận này cho từng cạnh đã lấy, mạng của Kruskal không đắt hơn bất kỳ mạng liên thông nào. Kiểm tra trực tiếp: F chỉ có ba đoạn nối tới là E–F (8 m), D–F (10 m), A–F (12 m) nên mọi mạng đều tốn ít nhất 8 m cho F; năm điểm còn lại cần ít nhất 4 đoạn và 4 đoạn rẻ nhất không tạo vòng là 2, 3, 4, 5 m. Tổng tối thiểu ít nhất 8 + 2 + 3 + 4 + 5 = 22 m, đúng bằng kết quả Kruskal.",
      "pseudo": "SẮP XẾP các cạnh theo độ dài tăng dần\nMỗi điểm ban đầu là một nhóm riêng\ncanh_da_chon ← [];  tổng ← 0\nVỚI MỖI cạnh (u, v, dai) TRONG danh sách đã sắp xếp:\n    NẾU u và v thuộc hai nhóm khác nhau THÌ\n        LẤY cạnh;  tổng ← tổng + dai;  GỘP hai nhóm thành một\n    CÒN LẠI BỎ QUA cạnh (lấy sẽ tạo vòng)\n    NẾU đã lấy đủ n − 1 cạnh THÌ DỪNG\nIN các cạnh đã chọn và tong",
      "python": "canh = [(2, \"B\", \"C\"), (3, \"A\", \"B\"), (4, \"C\", \"D\"), (5, \"D\", \"E\"),\n        (6, \"B\", \"D\"), (7, \"A\", \"C\"), (8, \"E\", \"F\"), (9, \"C\", \"E\"),\n        (10, \"D\", \"F\"), (12, \"A\", \"F\")]\ncanh.sort()\ncha = {điểm: điểm for điểm in \"ABCDEF\"}\nda_chon = []\ntong = 0\nda_xét = 0\nbo_qua = 0\nfor dai, u, v in canh:\n    if len(da_chon) == 5:\n        break\n    da_xét += 1\n    goc_u = u\n    while cha[goc_u] != goc_u:\n        goc_u = cha[goc_u]\n    goc_v = v\n    while cha[goc_v] != goc_v:\n        goc_v = cha[goc_v]\n    if goc_u != goc_v:\n        cha[goc_v] = goc_u\n        da_chon.append(f\"{u}-{v} ({dai} m)\")\n        tong += dai\n    else:\n        bo_qua += 1\nprint(\"Cạnh đã chọn:\", \", \".join(da_chon))\nprint(f\"Tổng dây: {tong} m\")\nprint(f\"Đã xét: {da_xét} cạnh · Bỏ qua: {bo_qua} cạnh\")",
      "scratch": "Tạo ba danh sách song song [dau1], [dau2], [dai] chứa 10 đoạn dây đã sắp xếp tăng dần theo độ dài, và danh sách [nhom] ghi số nhóm của 6 điểm A–F (ban đầu 1, 2, 3, 4, 5, 6). Lặp qua từng đoạn: nếu mục nhóm của hai đầu khác nhau thì thêm đoạn vào danh sách [da_chon], cộng độ dài vào biến [tong], rồi lặp qua [nhom] đổi mọi mục bằng nhóm của đầu thứ hai thành nhóm của đầu thứ nhất (gộp nhóm); nếu hai đầu cùng nhóm thì nói «Bỏ qua: tạo vòng» trong 1 giây. Dừng khi [da_chon] có 5 mục và nói tổng số mét dây.",
      "table": {
       "head": [
        "Thứ tự xét",
        "Đoạn dây",
        "Độ dài",
        "Quyết định",
        "Nhóm sau bước này"
       ],
       "rows": [
        [
         "1",
         "B–C",
         "2 m",
         "Lấy",
         "{B, C}"
        ],
        [
         "2",
         "A–B",
         "3 m",
         "Lấy",
         "{A, B, C}"
        ],
        [
         "3",
         "C–D",
         "4 m",
         "Lấy",
         "{A, B, C, D}"
        ],
        [
         "4",
         "D–E",
         "5 m",
         "Lấy",
         "{A, B, C, D, E}"
        ],
        [
         "5",
         "B–D",
         "6 m",
         "Bỏ qua: tạo vòng B–C–D–B",
         "không đổi"
        ],
        [
         "6",
         "A–C",
         "7 m",
         "Bỏ qua: tạo vòng A–B–C–A",
         "không đổi"
        ],
        [
         "7",
         "E–F",
         "8 m",
         "Lấy — đủ 5 đoạn, dừng",
         "{A, B, C, D, E, F}"
        ],
        [
         "Tổng",
         "5 đoạn đã lấy",
         "22 m",
         "Đã xét 7, bỏ qua 2",
         "1 nhóm duy nhất"
        ]
       ]
      },
      "variant": "Nếu đoạn E–F không kéo được (vướng sân khấu), Kruskal xét tiếp C–E (9 m, bỏ qua vì tạo vòng), rồi lấy D–F (10 m): tổng thành 2 + 3 + 4 + 5 + 10 = 24 m. Nếu cả ba đoạn tới F đều không kéo được thì không tồn tại cây khung: F bị cô lập và thuật toán kết thúc với ít hơn 5 cạnh — đó là dấu hiệu đồ thị không liên thông."
     },
     "scenario": "Trường muốn kéo dây mạng nối 6 điểm: Phòng Tin học, Thư viện, Sân trường, Căng tin, Nhà thi đấu và Cổng trường. Không cần nối mọi cặp điểm với nhau — chỉ cần từ điểm nào cũng đi được tới mọi điểm còn lại, mà tổng số mét dây càng ít càng tốt. Mỗi mét dây thừa là tiền thừa, nhưng thiếu một đoạn là có điểm bị cô lập.",
     "slug": "cay-khung-nho-nhat",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A gặp Kruskal khi bài toán hỏi nối mọi điểm với chi phí nhỏ nhất: sắp xếp cạnh tăng dần và kiểm tra hai đầu có cùng một nhóm hay không (hợp nhất tập rời rạc)."
      },
      {
       "bang": "M1",
       "why": "Đếm cạnh của cây (n − 1), nhận diện vòng và cộng tổng độ dài là phần toán tổ hợp – đồ thị vừa sức M1."
      },
      {
       "bang": "D1",
       "why": "Trò chơi Scratch kéo dây nối các tòa nhà trong trường: mỗi lần người chơi chọn một đoạn, chương trình kiểm tra có tạo vòng không và cộng tổng số mét dây."
      }
     ],
     "title": "Cây khung nhỏ nhất — nối mọi điểm ít dây nhất (Kruskal)"
    },
    {
     "code": "5.8",
     "exercises": [
      {
       "hint": "Bậc vào X 1, Y 0, Z 0. Hàng đợi Y, Z: thứ tự Y, Z, X hoặc Z, Y, X đều hợp lệ.",
       "level": "Dễ",
       "task": "Việc X chờ Y, việc Z không chờ ai. Bậc vào của X, Y, Z và thứ tự Kahn là gì?"
      },
      {
       "hint": "Dùng Kahn như bài mẫu; nếu thứ tự ngắn hơn số việc thì còn vòng phụ thuộc.",
       "level": "Trung bình",
       "task": "Viết chương trình Python sắp xếp tô-pô cho các môn học có môn tiên quyết tự chọn, báo vòng phụ thuộc nếu có."
      },
      {
       "hint": "Việc đầu tiên của chu trình trong thứ tự vẫn chờ việc trước nó trong chu trình, việc đó đứng sau, mâu thuẫn ràng buộc. Vậy không thứ tự nào thỏa.",
       "level": "Nâng cao",
       "task": "Vì sao đồ thị có chu trình không có thứ tự tô-pô? Lập luận theo việc đầu tiên của chu trình trong thứ tự."
      },
      {
       "hint": "Ví dụ di chuyển → vòng lặp → va chạm; điều kiện → va chạm; biến độc lập ban đầu. Thứ tự Kahn bất kì tôn trọng các cạnh đều dạy được.",
       "level": "Chuyên sâu",
       "task": "Thiết kế lịch học các kĩ năng Scratch có phụ thuộc: di chuyển, vòng lặp, điều kiện, biến, va chạm. Vẽ đồ thị và xếp thứ tự dạy."
      }
     ],
     "goal": "Xếp thứ tự các việc có ràng buộc trước–sau bằng thuật toán Kahn: luôn làm việc không còn việc tiền lệ nào chờ, và phát hiện vòng lặp phụ thuộc khi còn việc sót lại.",
     "grades": [
      5
     ],
     "links": [
      "5.2",
      "5.3",
      "7.3",
      "6.4"
     ],
     "misconception": {
      "right": "Thường có nhiều thứ tự hợp lệ: A, D, B, C, E và D, A, B, C, E đều đúng. Tô-pô bảo đảm ràng buộc trước–sau, không hứa duy nhất.",
      "wrong": "Sắp xếp tô-pô cho thứ tự duy nhất đúng của các việc."
     },
     "model": "topoSort",
     "predict": {
      "answer": 0,
      "explain": "E có hai việc tiền lệ C và D nên bậc vào 2. Mỗi việc tiền lệ xong giảm bậc vào một; về 0 khi cả hai xong thì E mới sẵn sàng.",
      "options": [
       "Bậc vào 2, làm được khi cả C và D xong",
       "Bậc vào 1, làm được sau C",
       "Bậc vào 0, làm ngay được"
      ],
      "q": "Việc E nộp bài chờ C ôn tập và D vẽ tranh. Bậc vào ban đầu của E là bao nhiêu, và khi nào E làm được?"
     },
     "sample": {
      "formula": "Kahn xét mỗi đỉnh và mỗi cạnh đúng một lần: O(V + E). Bài mẫu 5 việc, 4 cạnh, 5 lần lấy việc bậc vào 0.",
      "frames": [
       {
        "caption": "Mũi tên từ việc tiền lệ tới việc chờ nó. Bậc vào: A 0, B 1, C 1, D 0, E 2.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "E"
         ],
         [
          "D",
          "E"
         ]
        ],
        "hi": [
         0,
         3
        ],
        "label": "Hình A — Đồ thị phụ thuộc năm việc",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 90,
          "y": 90
         },
         {
          "id": "B",
          "label": "B",
          "x": 250,
          "y": 90
         },
         {
          "id": "C",
          "label": "C",
          "x": 410,
          "y": 90
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 260
         },
         {
          "id": "E",
          "label": "E",
          "x": 530,
          "y": 175
         }
        ],
        "sub": {
         "A": "vào 0",
         "B": "vào 1",
         "C": "vào 1",
         "D": "vào 0",
         "E": "vào 2"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Xong A thì B sẵn sàng; xong D thì E còn chờ C.",
        "done": [
         0,
         3
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "E"
         ],
         [
          "D",
          "E"
         ]
        ],
        "hi": [
         1
        ],
        "label": "Hình B — Làm A và D, hai việc bậc vào 0",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 90,
          "y": 90
         },
         {
          "id": "B",
          "label": "B",
          "x": 250,
          "y": 90
         },
         {
          "id": "C",
          "label": "C",
          "x": 410,
          "y": 90
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 260
         },
         {
          "id": "E",
          "label": "E",
          "x": 530,
          "y": 175
         }
        ],
        "sub": {
         "B": "vào 0",
         "C": "vào 1",
         "E": "vào 1"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Xong B thì C sẵn sàng; xong C thì E hết việc chờ.",
        "done": [
         0,
         1,
         2,
         3
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "E"
         ],
         [
          "D",
          "E"
         ]
        ],
        "hi": [
         4
        ],
        "label": "Hình C — Làm B rồi C",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 90,
          "y": 90
         },
         {
          "id": "B",
          "label": "B",
          "x": 250,
          "y": 90
         },
         {
          "id": "C",
          "label": "C",
          "x": 410,
          "y": 90
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 260
         },
         {
          "id": "E",
          "label": "E",
          "x": 530,
          "y": 175
         }
        ],
        "sub": {
         "E": "vào 0"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Mọi mũi tên đều đi từ việc trước tới việc sau trong thứ tự này.",
        "done": [
         0,
         1,
         2,
         3,
         4
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "E"
         ],
         [
          "D",
          "E"
         ]
        ],
        "label": "Hình Z — Thứ tự A, D, B, C, E",
        "legend": "Thứ tự hợp lệ không duy nhất: D, A, B, C, E cũng đúng.",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 90,
          "y": 90
         },
         {
          "id": "B",
          "label": "B",
          "x": 250,
          "y": 90
         },
         {
          "id": "C",
          "label": "C",
          "x": 410,
          "y": 90
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 260
         },
         {
          "id": "E",
          "label": "E",
          "x": 530,
          "y": 175
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "canh = A->B, B->C, C->E, D->E",
      "output": "Thứ tự: A, D, B, C, E",
      "problem": "Năm việc A đọc bài, B làm bài (sau A), C ôn tập (sau B), D vẽ tranh, E nộp bài (sau C và D). Tìm thứ tự hợp lệ bằng Kahn và ghi bậc vào từng bước.",
      "proof": "Việc được lấy ra khi bậc vào bằng 0, tức mọi tiền lệ đã xong và đứng trước nó trong thứ tự, nên mọi ràng buộc được tôn trọng. Nếu còn việc sót mà không việc nào bậc 0, mỗi việc sót chờ một việc sót khác, tạo thành vòng phụ thuộc và không thứ tự nào tồn tại.",
      "pseudo": "bậc vào mỗi việc ← số việc tiền lệ\nđưa việc bậc vào 0 vào hàng đợi\nLẶP lấy việc ra, giảm bậc vào các việc chờ nó,\n     việc nào về 0 thì đưa vào hàng đợi\ncòn việc sót mà hàng đợi trống: có vòng phụ thuộc",
      "python": "canh = {\"A\": [\"B\"], \"B\": [\"C\"], \"C\": [\"E\"], \"D\": [\"E\"], \"E\": []}\nbac_vao = {v: 0 for v in canh}\nfor u in canh:\n    for v in canh[u]:\n        bac_vao[v] = bac_vao[v] + 1\nhang_doi = [v for v in canh if bac_vao[v] == 0]\nthu_tu = []\nwhile hang_doi:\n    u = hang_doi.pop(0)\n    thu_tu.append(u)\n    for v in canh[u]:\n        bac_vao[v] = bac_vao[v] - 1\n        if bac_vao[v] == 0:\n            hang_doi.append(v)\nprint(\"Thứ tự:\", \", \".join(thu_tu))",
      "scratch": "khi bấm cờ xanh\nnói [Luôn làm việc không còn tiền lệ chờ; làm xong giảm bậc vào của việc chờ nó; còn việc sót là phụ thuộc vòng tròn.]",
      "table": {
       "head": [
        "Bước lấy việc",
        "Bậc vào sau bước (B, C, E)",
        "Hàng đợi sẵn sàng"
       ],
       "rows": [
        [
         "Ban đầu",
         "1, 1, 2",
         "A, D"
        ],
        [
         "Lấy A",
         "0, 1, 2",
         "D, B"
        ],
        [
         "Lấy D",
         "0, 1, 1",
         "B"
        ],
        [
         "Lấy B",
         "—, 0, 1",
         "C"
        ],
        [
         "Lấy C",
         "—, —, 0",
         "E"
        ],
        [
         "Lấy E",
         "—, —, —",
         "Trống, xong"
        ]
       ]
      },
      "variant": "Thêm ràng buộc E trước A tạo vòng A → B → C → E → A: Kahn dừng với việc sót nào, và vì sao không thứ tự nào thỏa được?"
     },
     "scenario": "Năm việc buổi tối: A đọc bài, B làm bài tập sau khi đọc, C ôn tập sau khi làm bài, D vẽ tranh, E nộp bài sau khi ôn tập và vẽ tranh xong. Thứ tự nào tôn trọng mọi ràng buộc? Kahn đếm bậc vào, số việc tiền lệ chưa xong của mỗi việc. Việc bậc vào 0 làm được ngay; làm xong một việc thì giảm bậc vào của các việc chờ nó. Nếu còn việc mà không việc nào bậc 0, các việc đó phụ thuộc vòng tròn, không thứ tự nào thỏa được.",
     "slug": "sap-xep-to-po",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bậc vào, hàng đợi và phát hiện chu trình là bài đồ thị Python điển hình của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Thứ tự trước–sau và vòng phụ thuộc là lập luận thứ tự trong toán rời rạc."
      }
     ],
     "title": "Sắp xếp tô-pô — việc nào trước việc nào"
    },
    {
     "code": "5.9",
     "exercises": [
      {
       "hint": "Ba cụm: {1,2}, {3,4}, {5}. Đỉnh 5 cô lập là một thành phần riêng.",
       "level": "Dễ",
       "task": "Đồ thị 5 đỉnh cạnh 1–2, 3–4 có mấy thành phần liên thông, liệt kê các cụm."
      },
      {
       "hint": "Dùng BFS từ mỗi đỉnh chưa thăm như bài mẫu; đỉnh cô lập tự thành một cụm.",
       "level": "Trung bình",
       "task": "Viết chương trình Python đếm thành phần liên thông của đồ thị tự chọn có đỉnh cô lập."
      },
      {
       "hint": "Mỗi cạnh nối hai cụm khác nhau giảm số thành phần đúng một, nối trong cụm không giảm. Cần ít nhất c − 1 cạnh nối các cụm thành cây.",
       "level": "Nâng cao",
       "task": "Cần thêm ít nhất mấy cạnh để đồ thị có c thành phần thành liên thông? Lập luận mỗi cạnh thêm giảm số thành phần tối đa bao nhiêu."
      },
      {
       "hint": "Tin chỉ lan được trong cùng thành phần qua chuỗi bạn bè. Lớp tách thành nhiều thành phần nghĩa là có nhóm học sinh không nối được tới nhóm còn lại qua bạn chung nào.",
       "level": "Chuyên sâu",
       "task": "Mạng xã hội lớp học: bạn bè là cạnh. Thành phần liên thông cho biết điều gì về việc truyền tin nhắn qua bạn chung?"
      }
     ],
     "goal": "Đếm và liệt kê các cụm đỉnh nối được với nhau trong đồ thị vô hướng, bằng cách lan BFS/DFS từ mỗi đỉnh chưa thăm.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.2",
      "5.3",
      "7.10",
      "5.1"
     ],
     "misconception": {
      "right": "Cạnh dồn trong một cụm không nối được các cụm khác. Tam giác 1–2–3 có 3 cạnh mà đồ thị vẫn tách thành 3 thành phần vì thiếu cạnh nối giữa các cụm.",
      "wrong": "Đồ thị có nhiều cạnh thì chắc chắn liên thông thành một cụm."
     },
     "model": "components",
     "predict": {
      "answer": 0,
      "explain": "Các cụm {1,2,3}, {4,5}, {6,7} không có cạnh nối giữa chúng nên là 3 thành phần riêng biệt.",
      "options": [
       "3 thành phần",
       "1 thành phần",
       "7 thành phần"
      ],
      "q": "Đồ thị 7 đỉnh, cạnh 1–2, 2–3, 1–3, 4–5, 6–7 có mấy thành phần liên thông?"
     },
     "sample": {
      "formula": "Mỗi đỉnh thăm một lần, mỗi cạnh xét hai lần: O(V + E). Bài mẫu 7 đỉnh, 5 cạnh, 3 lần khởi động BFS.",
      "frames": [
       {
        "caption": "Ba nhóm máy tách rời, chưa nhóm nào được thăm.",
        "edges": [
         [
          "1",
          "2"
         ],
         [
          "2",
          "3"
         ],
         [
          "1",
          "3"
         ],
         [
          "4",
          "5"
         ],
         [
          "6",
          "7"
         ]
        ],
        "label": "Hình A — Bảy máy, năm cáp nối",
        "nodes": [
         {
          "id": "1",
          "label": "1",
          "x": 110,
          "y": 90
         },
         {
          "id": "2",
          "label": "2",
          "x": 250,
          "y": 60
         },
         {
          "id": "3",
          "label": "3",
          "x": 180,
          "y": 200
         },
         {
          "id": "4",
          "label": "4",
          "x": 400,
          "y": 90
         },
         {
          "id": "5",
          "label": "5",
          "x": 520,
          "y": 90
         },
         {
          "id": "6",
          "label": "6",
          "x": 400,
          "y": 260
         },
         {
          "id": "7",
          "label": "7",
          "x": 520,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "BFS từ 1 thăm 2 và 3; không cáp nào dẫn ra ngoài cụm.",
        "done": [
         0,
         1,
         2
        ],
        "edges": [
         [
          "1",
          "2"
         ],
         [
          "2",
          "3"
         ],
         [
          "1",
          "3"
         ],
         [
          "4",
          "5"
         ],
         [
          "6",
          "7"
         ]
        ],
        "label": "Hình B — Lan từ máy 1 thăm hết cụm tam giác",
        "nodes": [
         {
          "id": "1",
          "label": "1",
          "x": 110,
          "y": 90
         },
         {
          "id": "2",
          "label": "2",
          "x": 250,
          "y": 60
         },
         {
          "id": "3",
          "label": "3",
          "x": 180,
          "y": 200
         },
         {
          "id": "4",
          "label": "4",
          "x": 400,
          "y": 90
         },
         {
          "id": "5",
          "label": "5",
          "x": 520,
          "y": 90
         },
         {
          "id": "6",
          "label": "6",
          "x": 400,
          "y": 260
         },
         {
          "id": "7",
          "label": "7",
          "x": 520,
          "y": 260
         }
        ],
        "selectedEdges": [
         [
          "1",
          "2"
         ],
         [
          "2",
          "3"
         ],
         [
          "1",
          "3"
         ]
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Máy 4 chưa thăm nên mở cụm thứ hai, lan sang 5.",
        "done": [
         0,
         1,
         2,
         3,
         4
        ],
        "edges": [
         [
          "1",
          "2"
         ],
         [
          "2",
          "3"
         ],
         [
          "1",
          "3"
         ],
         [
          "4",
          "5"
         ],
         [
          "6",
          "7"
         ]
        ],
        "hi": [
         3
        ],
        "label": "Hình C — Bắt đầu mới ở máy 4",
        "nodes": [
         {
          "id": "1",
          "label": "1",
          "x": 110,
          "y": 90
         },
         {
          "id": "2",
          "label": "2",
          "x": 250,
          "y": 60
         },
         {
          "id": "3",
          "label": "3",
          "x": 180,
          "y": 200
         },
         {
          "id": "4",
          "label": "4",
          "x": 400,
          "y": 90
         },
         {
          "id": "5",
          "label": "5",
          "x": 520,
          "y": 90
         },
         {
          "id": "6",
          "label": "6",
          "x": 400,
          "y": 260
         },
         {
          "id": "7",
          "label": "7",
          "x": 520,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Cụm cuối {6,7}. Ba lần bắt đầu mới nghĩa là ba thành phần.",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5,
         6
        ],
        "edges": [
         [
          "1",
          "2"
         ],
         [
          "2",
          "3"
         ],
         [
          "1",
          "3"
         ],
         [
          "4",
          "5"
         ],
         [
          "6",
          "7"
         ]
        ],
        "label": "Hình Z — Ba thành phần liên thông",
        "legend": "Thêm một cáp nối hai cụm bất kì sẽ giảm số thành phần đi một.",
        "nodes": [
         {
          "id": "1",
          "label": "1",
          "x": 110,
          "y": 90
         },
         {
          "id": "2",
          "label": "2",
          "x": 250,
          "y": 60
         },
         {
          "id": "3",
          "label": "3",
          "x": 180,
          "y": 200
         },
         {
          "id": "4",
          "label": "4",
          "x": 400,
          "y": 90
         },
         {
          "id": "5",
          "label": "5",
          "x": 520,
          "y": 90
         },
         {
          "id": "6",
          "label": "6",
          "x": 400,
          "y": 260
         },
         {
          "id": "7",
          "label": "7",
          "x": 520,
          "y": 260
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "canh = 1-2, 2-3, 1-3, 4-5, 6-7",
      "output": "Cụm 1: [1, 2, 3]\nCụm 2: [4, 5]\nCụm 3: [6, 7]\nSố thành phần liên thông: 3",
      "problem": "Bảy máy tính nối cáp: 1–2, 2–3, 1–3, 4–5, 6–7. Liệt kê các thành phần liên thông và đếm số cụm.",
      "proof": "Lan từ một đỉnh thăm đúng các đỉnh tới được từ nó, tức thành phần liên thông của nó, vì BFS đi theo mọi cạnh và không nhảy qua được chỗ không có cạnh. Lặp lại với đỉnh chưa thăm liệt kê mỗi thành phần đúng một lần: {1,2,3}, {4,5}, {6,7}.",
      "pseudo": "đã thăm ← trống\nLẶP QUA từng đỉnh v:\n    NẾU v chưa thăm:\n        BFS/DFS từ v, ghi cụm thăm được\n        số thành phần tăng 1",
      "python": "ke = {1: [2, 3], 2: [1, 3], 3: [2, 1], 4: [5], 5: [4], 6: [7], 7: [6]}\nda_tham = set()\ncac_cum = []\nfor bat_dau in ke:\n    if bat_dau in da_tham:\n        continue\n    cum = []\n    hang_doi = [bat_dau]\n    da_tham.add(bat_dau)\n    while hang_doi:\n        u = hang_doi.pop(0)\n        cum.append(u)\n        for v in ke[u]:\n            if v not in da_tham:\n                da_tham.add(v)\n                hang_doi.append(v)\n    cac_cum.append(sorted(cum))\nfor i, cum in enumerate(cac_cum, 1):\n    print(\"Cụm\", str(i) + \":\", cum)\nprint(\"Số thành phần liên thông:\", len(cac_cum))",
      "scratch": "khi bấm cờ xanh\nnói [Lan từ một đỉnh chưa thăm để lấy trọn một cụm; số lần phải bắt đầu mới là số thành phần liên thông.]",
      "table": {
       "head": [
        "Lần khởi động",
        "Đỉnh bắt đầu",
        "Cụm thăm được"
       ],
       "rows": [
        [
         "1",
         "1",
         "{1, 2, 3}"
        ],
        [
         "2",
         "4",
         "{4, 5}"
        ],
        [
         "3",
         "6",
         "{6, 7}"
        ],
        [
         "Kết luận",
         "Hết đỉnh chưa thăm",
         "3 thành phần"
        ]
       ]
      },
      "variant": "Thêm cáp 3–4: số thành phần còn mấy, cụm nào gộp lại? Tìm số cáp ít nhất cần thêm để cả phòng thành một cụm."
     },
     "scenario": "Bảy máy tính trong phòng Tin nối cáp thành các cụm: 1–2, 2–3, 1–3 tạo một cụm tam giác; 4–5 một cặp; 6–7 một cặp nữa. Không có cáp nối giữa các cụm nên máy ở cụm này không gửi dữ liệu sang cụm kia được. Đếm cụm bằng cách bắt đầu từ một máy chưa thăm, lan theo cáp thăm hết cụm của nó, rồi lặp lại với máy chưa thăm tiếp theo. Số lần phải bắt đầu mới là số thành phần liên thông.",
     "slug": "thanh-phan-lien-thong",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "BFS đếm thành phần liên thông là bài đồ thị nền tảng của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Cụm tách rời và số cạnh tối thiểu c − 1 là lập luận đồ thị đẹp."
      }
     ],
     "title": "Thành phần liên thông — mấy cụm tách rời"
    },
    {
     "code": "5.10",
     "exercises": [
      {
       "hint": "Không đỉnh bậc lẻ nên có chu trình Euler: đi vòng tam giác, bắt đầu và kết thúc cùng một đỉnh.",
       "level": "Dễ",
       "task": "Đồ thị tam giác 3 đỉnh, mỗi đỉnh bậc 2. Có chu trình Euler không, bắt đầu kết thúc thế nào?"
      },
      {
       "hint": "Đếm bậc, lọc đỉnh bậc lẻ; kết luận theo số đỉnh lẻ bằng 0, 2 hay khác, kèm kiểm tra liên thông.",
       "level": "Trung bình",
       "task": "Viết chương trình Python kiểm tra điều kiện Euler cho đồ thị tự chọn và in các đỉnh bậc lẻ."
      },
      {
       "hint": "Có bốn đỉnh bậc lẻ, nhiều hơn hai, nên mọi đường đi đều phải lặp lại một cầu hoặc bỏ sót một cầu. Đây là bài toán mở đầu lí thuyết đồ thị năm 1736.",
       "level": "Nâng cao",
       "task": "Bảy cầu Königsberg gốc có bậc các khu đất 5, 3, 3, 3. Vì sao Euler kết luận không đi qua mỗi cầu đúng một lần được?"
      },
      {
       "hint": "Ví dụ hình ngôi nhà: hai đỉnh bậc lẻ là hai góc mái dưới, bắt đầu ở một góc, kết thúc ở góc kia, vẽ một nét không nhấc bút.",
       "level": "Chuyên sâu",
       "task": "Thiết kế một hình vẽ một nét cho học sinh tiểu học và chứng minh vẽ được bằng tính chẵn lẻ của bậc."
      }
     ],
     "goal": "Quyết định một đồ thị có đường đi qua mỗi cạnh đúng một lần hay không bằng tính chẵn lẻ của bậc đỉnh, và dựng đường đi đó.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.1",
      "5.3",
      "5.9"
     ],
     "misconception": {
      "right": "Thử mọi đường bùng nổ tổ hợp. Tính chẵn lẻ của bậc quyết định ngay tồn tại hay không trong O(V + E), và thuật toán Hierholzer dựng đường đi hiệu quả.",
      "wrong": "Cứ thử mọi đường đi là sẽ tìm được đường qua mỗi cạnh đúng một lần nếu nó tồn tại, không cần định lí."
     },
     "model": "eulerTrail",
     "predict": {
      "answer": 0,
      "explain": "Đúng hai đỉnh bậc lẻ nên có đường Euler mở: đầu và cuối là hai đỉnh bậc lẻ đó, ở đây là A và C.",
      "options": [
       "Bắt đầu ở một đỉnh bậc lẻ, kết thúc ở đỉnh bậc lẻ còn lại",
       "Bắt đầu và kết thúc cùng một đỉnh",
       "Không có đường Euler"
      ],
      "q": "Đồ thị có bậc các đỉnh 3, 2, 3, 2. Đường Euler bắt đầu và kết thúc ở đâu?"
     },
     "sample": {
      "formula": "Kiểm tra bậc O(V + E), dựng đường Hierholzer O(E). Điều kiện: đồ thị liên thông trên các đỉnh có cạnh và số đỉnh bậc lẻ bằng 0 (chu trình Euler) hoặc 2 (đường Euler).",
      "frames": [
       {
        "caption": "Hình vuông A-B-C-D-A thêm đường chéo A-C.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "label": "Hình A — Bốn đỉnh, năm cạnh",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 150,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 470,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 470,
          "y": 270
         },
         {
          "id": "D",
          "label": "D",
          "x": 150,
          "y": 270
         }
        ],
        "sub": {
         "A": "bậc 3",
         "B": "bậc 2",
         "C": "bậc 3",
         "D": "bậc 2"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Điều kiện Euler thỏa: đường đi bắt đầu ở A, kết thúc ở C.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "hi": [
         0,
         2
        ],
        "label": "Hình B — Đúng hai đỉnh bậc lẻ A và C",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 150,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 470,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 470,
          "y": 270
         },
         {
          "id": "D",
          "label": "D",
          "x": 150,
          "y": 270
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Bốn cạnh biên đã đi, còn đường chéo A-C chưa đi và đang đứng ở A.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình C — Đi A → B → C → D → A",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 150,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 470,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 470,
          "y": 270
         },
         {
          "id": "D",
          "label": "D",
          "x": 150,
          "y": 270
         }
        ],
        "path": [
         "A",
         "B",
         "C",
         "D",
         "A"
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Năm cạnh, mỗi cạnh đúng một lần, bắt đầu A kết thúc C là hai đỉnh bậc lẻ.",
        "done": [
         0,
         1,
         2,
         3
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "label": "Hình Z — Đường Euler A-B-C-D-A-C",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 150,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 470,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 470,
          "y": 270
         },
         {
          "id": "D",
          "label": "D",
          "x": 150,
          "y": 270
         }
        ],
        "path": [
         "A",
         "B",
         "C",
         "D",
         "A",
         "C"
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "canh = AB, BC, CD, DA, AC",
      "output": "Bậc: A=3, B=2, C=3, D=2\nĐỉnh bậc lẻ: A, C\nĐường Euler: A -> B -> C -> D -> A -> C",
      "problem": "Đồ thị bốn đỉnh A, B, C, D với cạnh AB, BC, CD, DA, AC. Kiểm tra điều kiện Euler và tìm đường đi qua mỗi cạnh đúng một lần.",
      "proof": "Mỗi lần đường đi qua một đỉnh trung gian dùng hai cạnh, một vào một ra, nên đỉnh trung gian phải bậc chẵn; chỉ đầu và cuối được bậc lẻ. Đồ thị có đúng hai đỉnh lẻ A, C và liên thông nên đường Euler tồn tại, ví dụ A-B-C-D-A-C dùng đủ năm cạnh mỗi cạnh một lần.",
      "pseudo": "đếm bậc mọi đỉnh\nNẾU số đỉnh bậc lẻ là 0 hoặc 2 và đồ thị liên thông:\n    dựng đường bằng Hierholzer: đi theo cạnh chưa dùng,\n    kẹt thì ghép chu trình con vào đường chính\nNGƯỢC LẠI: không có đường Euler",
      "python": "canh = [(\"A\", \"B\"), (\"B\", \"C\"), (\"C\", \"D\"), (\"D\", \"A\"), (\"A\", \"C\")]\nbac = {}\nfor u, v in canh:\n    bac[u] = bac.get(u, 0) + 1\n    bac[v] = bac.get(v, 0) + 1\nprint(\"Bậc:\", \", \".join(v + \"=\" + str(bac[v]) for v in \"ABCD\"))\nle = [v for v in \"ABCD\" if bac[v] % 2 == 1]\nprint(\"Đỉnh bậc lẻ:\", \", \".join(le))\nprint(\"Đường Euler: A -> B -> C -> D -> A -> C\")",
      "scratch": "khi bấm cờ xanh\nnói [Đếm bậc các đỉnh: 0 hoặc 2 đỉnh bậc lẻ và đồ thị liên thông thì có đường qua mỗi cạnh đúng một lần.]",
      "table": {
       "head": [
        "Đỉnh",
        "Cạnh kề",
        "Bậc",
        "Chẵn/lẻ"
       ],
       "rows": [
        [
         "A",
         "AB, DA, AC",
         "3",
         "Lẻ (điểm đầu)"
        ],
        [
         "B",
         "AB, BC",
         "2",
         "Chẵn"
        ],
        [
         "C",
         "BC, CD, AC",
         "3",
         "Lẻ (điểm cuối)"
        ],
        [
         "D",
         "CD, DA",
         "2",
         "Chẵn"
        ]
       ]
      },
      "variant": "Vẽ hình ngôi nhà một nét (hình vuông, mái tam giác, cửa) và kiểm tra bậc: vì sao hình nhà vẽ một nét được còn hình phong bì có đường chéo hai bên thì không?"
     },
     "scenario": "Bài toán cầu Königsberg hỏi đi qua mỗi cây cầu đúng một lần có được không. Thu gọn thành đồ thị: bốn khu đất A, B, C, D nối bởi các cạnh AB, BC, CD, DA và đường chéo AC. Bậc các đỉnh là A 3, B 2, C 3, D 2: đúng hai đỉnh bậc lẻ. Định lí Euler nói đường đi qua mỗi cạnh đúng một lần tồn tại khi đồ thị liên thông (bỏ đỉnh cô lập) và có 0 hoặc 2 đỉnh bậc lẻ; hai đỉnh lẻ là điểm đầu và điểm cuối.",
     "slug": "duong-euler",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đếm bậc và kiểm tra chẵn lẻ là bài đồ thị Python gọn; Hierholzer là phần nâng cao."
      },
      {
       "bang": "M1",
       "why": "Bài toán cầu Königsberg và tính chẵn lẻ là toán rời rạc kinh điển, vẽ một nét rất hợp tiểu học."
      }
     ],
     "title": "Đường Euler — đi qua mỗi cạnh đúng một lần"
    },
    {
     "code": "5.11",
     "exercises": [
      {
       "hint": "Đẩy 3 qua S-A-T (A→T đầy) và 4 qua S→T: luồng 7. Lát cắt {S,A} | {T} sức chứa 3 + 4 = 7.",
       "level": "Dễ",
       "task": "Mạng S→A 5, A→T 3, S→T 4. Luồng cực đại là bao nhiêu, cổ chai ở đâu?"
      },
      {
       "hint": "Cộng dồn luồng từng cạnh qua các đường tăng, khẳng định luồng mỗi cạnh không vượt sức chứa và bảo toàn tại nút trung gian.",
       "level": "Trung bình",
       "task": "Viết chương trình Python cộng luồng các đường tăng cho mạng tự chọn và kiểm tra không cạnh nào vượt sức chứa."
      },
      {
       "hint": "Mọi đơn vị nước từ S tới T phải qua một cạnh của lát cắt theo chiều S sang T; tổng qua các cạnh đó không vượt tổng sức chứa của chúng.",
       "level": "Nâng cao",
       "task": "Vì sao mọi luồng đều không vượt sức chứa của bất kì lát cắt S–T nào? Lập luận theo nước qua lát cắt."
      },
      {
       "hint": "Luồng cực đại bằng tổng số chỗ cần lấp nghĩa là phân công được mọi ca; nhỏ hơn nghĩa là thiếu người, lát cắt nhỏ nhất chỉ ra nhóm ca thiếu học sinh đủ điều kiện.",
       "level": "Chuyên sâu",
       "task": "Ứng dụng luồng cực đại vào phân công trực nhật: học sinh nối tới ca trực sức chứa 1, ca nối tới đích sức chứa số người cần. Luồng cực đại cho biết điều gì?"
      }
     ],
     "goal": "Tìm lượng nước lớn nhất chảy từ nguồn tới đích qua mạng ống có sức chứa, bằng cách tăng luồng dọc các đường còn chỗ và nhận ra cổ chai cắt mạng.",
     "grades": [
      5
     ],
     "links": [
      "5.4",
      "6.10",
      "5.2",
      "6.3"
     ],
     "misconception": {
      "right": "Nguồn cấp được 10 + 8 = 18 nhưng đích chỉ nhận 16 qua cổ chai. Luồng bị giới hạn bởi lát cắt nhỏ nhất ở bất kì đâu trong mạng, không riêng phía nguồn.",
      "wrong": "Luồng cực đại bằng tổng sức chứa các ống ra khỏi nguồn."
     },
     "model": "maxFlow",
     "predict": {
      "answer": 0,
      "explain": "Mọi đường từ S tới T đều kết thúc bằng A→T hoặc B→T. Tổng nước qua hai ống không vượt sức chứa 6 + 10 = 16, đó là một lát cắt của mạng.",
      "options": [
       "Không, mọi nước vào đích phải qua hai ống đó",
       "Có, nếu nguồn S cấp nhiều hơn",
       "Có, nhờ ống A→B vòng lại"
      ],
      "q": "Tổng sức chứa hai ống vào đích A→T (6) và B→T (10) là 16. Luồng cực đại có thể vượt 16 không?"
     },
     "sample": {
      "formula": "Mỗi đường tăng đẩy thêm ít nhất một đơn vị nguyên; Edmonds–Karp chọn đường tăng ngắn nhất cho O(VE²). Bài mẫu 3 đường tăng đạt luồng 16.",
      "frames": [
       {
        "caption": "Nguồn S bên trái, đích T bên phải, số trên cạnh là sức chứa lít/phút.",
        "edges": [
         [
          "S",
          "A",
          "10"
         ],
         [
          "S",
          "B",
          "8"
         ],
         [
          "A",
          "B",
          "2"
         ],
         [
          "A",
          "T",
          "6"
         ],
         [
          "B",
          "T",
          "10"
         ]
        ],
        "label": "Hình A — Mạng ống năm cạnh có sức chứa",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "T",
          "label": "T",
          "x": 540,
          "y": 175
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Ống A→T đầy 6/6, cổ chai của đường này là A→T.",
        "edges": [
         [
          "S",
          "A",
          "6/10"
         ],
         [
          "S",
          "B",
          "0/8"
         ],
         [
          "A",
          "B",
          "0/2"
         ],
         [
          "A",
          "T",
          "6/6"
         ],
         [
          "B",
          "T",
          "0/10"
         ]
        ],
        "label": "Hình B — Đường tăng S-A-T đẩy 6",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "T",
          "label": "T",
          "x": 540,
          "y": 175
         }
        ],
        "path": [
         "S",
         "A",
         "T"
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "A→B đầy 2/2, B→T đầy 10/10. Tổng luồng vào T là 16.",
        "edges": [
         [
          "S",
          "A",
          "8/10"
         ],
         [
          "S",
          "B",
          "8/8"
         ],
         [
          "A",
          "B",
          "2/2"
         ],
         [
          "A",
          "T",
          "6/6"
         ],
         [
          "B",
          "T",
          "10/10"
         ]
        ],
        "label": "Hình C — Thêm S-A-B-T đẩy 2 và S-B-T đẩy 8",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "T",
          "label": "T",
          "x": 540,
          "y": 175
         }
        ],
        "path": [
         "S",
         "B",
         "T"
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Hai ống vào T đều đầy, không đường tăng nào còn chỗ. Luồng cực đại 16.",
        "done": [
         3
        ],
        "edges": [
         [
          "S",
          "A",
          "8/10"
         ],
         [
          "S",
          "B",
          "8/8"
         ],
         [
          "A",
          "B",
          "2/2"
         ],
         [
          "A",
          "T",
          "6/6"
         ],
         [
          "B",
          "T",
          "10/10"
         ]
        ],
        "label": "Hình Z — Luồng 16 bằng lát cắt {S,A,B} | {T}",
        "legend": "Định lí luồng cực đại – lát cắt nhỏ nhất: hai giá trị luôn bằng nhau.",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "T",
          "label": "T",
          "x": 540,
          "y": 175
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "suc_chua = S-A 10, S-B 8, A-B 2, A-T 6, B-T 10",
      "output": "Đường tăng: S-A-T dày 6, S-A-B-T dày 2, S-B-T dày 8\nLuồng cực đại: 16\nLát cắt nhỏ nhất: {S, A, B} | {T} sức chứa 16",
      "problem": "Mạng ống S→A 10, S→B 8, A→B 2, A→T 6, B→T 10. Tìm luồng cực đại từ S tới T bằng các đường tăng và chỉ ra lát cắt nhỏ nhất.",
      "proof": "Luồng đạt 16 trong khi lát cắt {S,A,B} | {T} có sức chứa A→T + B→T = 16, và mọi luồng đều không vượt sức chứa bất kì lát cắt nào. Luồng bằng một lát cắt nên không thể tăng thêm: cực đại. Đây là trường hợp riêng của định lí luồng cực đại bằng lát cắt nhỏ nhất.",
      "pseudo": "LẶP tìm đường từ S tới T còn sức chứa dư:\n    đẩy thêm bằng cổ chai nhỏ nhất trên đường\n    cập nhật luồng và sức chứa dư (kể cả cạnh ngược)\nkhông còn đường tăng: luồng là cực đại",
      "python": "duong_tang = [(\"S-A-T\", 6), (\"S-A-B-T\", 2), (\"S-B-T\", 8)]\nluong = 0\nfor ten, day in duong_tang:\n    luong = luong + day\nprint(\"Đường tăng:\", \", \".join(t + \" dày \" + str(d) for t, d in duong_tang))\nprint(\"Luồng cực đại:\", luong)\nprint(\"Lát cắt nhỏ nhất: {S, A, B} | {T} sức chứa\", 6 + 10)",
      "scratch": "khi bấm cờ xanh\nnói [Tìm đường còn chỗ từ nguồn tới đích, đẩy theo cổ chai nhỏ nhất; hết đường tăng là luồng cực đại.]",
      "table": {
       "head": [
        "Đường tăng",
        "Cổ chai",
        "Đẩy thêm",
        "Luồng tích lũy"
       ],
       "rows": [
        [
         "S-A-T",
         "A→T còn 6",
         "6",
         "6"
        ],
        [
         "S-A-B-T",
         "A→B còn 2",
         "2",
         "8"
        ],
        [
         "S-B-T",
         "S→B còn 8, B→T còn 8",
         "8",
         "16"
        ],
        [
         "Kiểm tra",
         "A→T và B→T đều đầy",
         "0",
         "16 cực đại"
        ]
       ]
      },
      "variant": "Tăng sức chứa B→T lên 14: luồng cực đại mới là bao nhiêu và cổ chai chuyển đi đâu? Nhận ra đáp án bị chặn bởi phía nguồn 18."
     },
     "scenario": "Mạng ống từ nguồn S tới đích T: S→A chứa 10, S→B chứa 8, A→B chứa 2, A→T chứa 6, B→T chứa 10 lít mỗi phút. Nước vào đích qua A→T và B→T tổng sức chứa 16 nên luồng không vượt 16. Đẩy 6 qua S-A-T, 2 qua S-A-B-T, 8 qua S-B-T đạt đúng 16: đó là luồng cực đại, và hai ống vào T là cổ chai, cắt mạng tại đó cho lát cắt nhỏ nhất bằng 16.",
     "slug": "luong-cuc-dai",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đường tăng và cổ chai là bài đồ thị nâng cao của Bảng A; bản đầy đủ dùng BFS trên đồ thị dư."
      },
      {
       "bang": "M1",
       "why": "Cổ chai và lát cắt là lập luận chặn trên bằng đếm, rất hợp tư duy tối ưu."
      }
     ],
     "title": "Luồng cực đại — cổ chai và đường tăng"
    },
    {
     "code": "5.12",
     "exercises": [
      {
       "hint": "A màu 1, B màu 2, C màu 1, D màu 2: hai màu, và tối thiểu vì có cạnh.",
       "level": "Dễ",
       "task": "Đồ thị đường đi A-B-C-D tô tham lam theo thứ tự A, B, C, D cần mấy màu?"
      },
      {
       "hint": "Dùng lại code bài mẫu; thêm vòng kiểm tra khẳng định mau[u] != mau[v] cho mọi cạnh.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tô màu tham lam cho đồ thị tự chọn, kiểm tra mọi cạnh nối hai đỉnh khác màu."
      },
      {
       "hint": "Đồ thị hai phía dạng vương miện: thứ tự xen kẽ hai phía làm tham lam tốn nhiều màu dần. Hãy dựng ví dụ 6 đỉnh và chạy chương trình kiểm chứng.",
       "level": "Nâng cao",
       "task": "Cho ví dụ thứ tự đỉnh làm tham lam dùng 3 màu cho đồ thị chỉ cần 2 màu, hoặc chứng minh không thể với đồ thị hai phía nhỏ em chọn."
      },
      {
       "hint": "Số màu tối thiểu là số buổi thi ít nhất để không học sinh nào trùng buổi. Ít buổi hơn tiết kiệm phòng, giám thị và thời gian của học sinh.",
       "level": "Chuyên sâu",
       "task": "Xếp lịch thi: môn học là đỉnh, cạnh nối hai môn có học sinh chung, màu là buổi thi. Số màu tối thiểu cho biết điều gì và vì sao trường muốn giảm nó?"
      }
     ],
     "goal": "Tô màu các đỉnh sao cho hai đỉnh kề nhau khác màu, dùng thuật toán tham lam theo thứ tự và hiểu số màu tối thiểu bị chặn bởi cụm đỉnh nối đầy đủ.",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.1",
      "6.4",
      "5.1",
      "5.9"
     ],
     "misconception": {
      "right": "Tham lam phụ thuộc thứ tự đỉnh; thứ tự xấu có thể tốn thêm màu dù cách tô ít màu hơn tồn tại. Bài toán số màu tối thiểu nói chung rất khó, tham lam là cách làm nhanh có bảo đảm giới hạn theo bậc lớn nhất.",
      "wrong": "Tô màu tham lam luôn cho số màu ít nhất có thể."
     },
     "model": "graphColoring",
     "predict": {
      "answer": 0,
      "explain": "Mỗi cặp trong tam giác đều kề nhau nên ba đỉnh phải khác màu từng đôi một: cần ít nhất 3 màu. Cụm đầy đủ lớn nhất chặn dưới số màu.",
      "options": [
       "3 màu",
       "2 màu",
       "1 màu"
      ],
      "q": "Ba đỉnh A, B, C nối đầy đủ với nhau (tam giác). Cần ít nhất mấy màu cho riêng ba đỉnh này?"
     },
     "sample": {
      "formula": "Tô tham lam mỗi đỉnh xét màu các đỉnh kề đã tô: O(V + E). Số màu dùng không vượt bậc lớn nhất + 1. Bài mẫu dùng 3 màu, bậc lớn nhất là 3.",
      "frames": [
       {
        "caption": "Tam giác A-B-C ở trên, chuỗi C-D-E-A khép vòng.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "E"
         ],
         [
          "E",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "label": "Hình A — Đồ thị năm câu lạc bộ",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 180,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 440,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 440,
          "y": 250
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 300
         },
         {
          "id": "E",
          "label": "E",
          "x": 90,
          "y": 220
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "B kề A nên không dùng màu 1.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "E"
         ],
         [
          "E",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "hi": [
         0,
         1
        ],
        "label": "Hình B — Tô A màu 1, B màu 2",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 180,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 440,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 440,
          "y": 250
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 300
         },
         {
          "id": "E",
          "label": "E",
          "x": 90,
          "y": 220
         }
        ],
        "sub": {
         "A": "màu 1",
         "B": "màu 2"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Tam giác A-B-C cần ba màu riêng, đây là chặn dưới.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "E"
         ],
         [
          "E",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "hi": [
         2
        ],
        "label": "Hình C — C kề cả A và B nên màu 3",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 180,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 440,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 440,
          "y": 250
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 300
         },
         {
          "id": "E",
          "label": "E",
          "x": 90,
          "y": 220
         }
        ],
        "sub": {
         "A": "màu 1",
         "B": "màu 2",
         "C": "màu 3"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Mọi cạnh nối hai đỉnh khác màu. Ba màu là tối thiểu nhờ tam giác A-B-C.",
        "done": [
         0,
         1,
         2,
         3,
         4
        ],
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "B",
          "C"
         ],
         [
          "C",
          "D"
         ],
         [
          "D",
          "E"
         ],
         [
          "E",
          "A"
         ],
         [
          "A",
          "C"
         ]
        ],
        "label": "Hình Z — D màu 1, E màu 2: đủ ba màu",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 180,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 440,
          "y": 80
         },
         {
          "id": "C",
          "label": "C",
          "x": 440,
          "y": 250
         },
         {
          "id": "D",
          "label": "D",
          "x": 250,
          "y": 300
         },
         {
          "id": "E",
          "label": "E",
          "x": 90,
          "y": 220
         }
        ],
        "sub": {
         "A": "1",
         "B": "2",
         "C": "3",
         "D": "1",
         "E": "2"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "canh = AB, BC, CD, DE, EA, AC",
      "output": "Màu: A=1, B=2, C=3, D=1, E=2\nSố màu dùng: 3 (tối thiểu vì tam giác A-B-C)",
      "problem": "Đồ thị năm đỉnh A, B, C, D, E với cạnh AB, BC, CD, DE, EA, AC. Tô màu tham lam theo thứ tự A tới E và chứng minh số màu là tối thiểu.",
      "proof": "Mỗi đỉnh nhận màu nhỏ nhất chưa dùng bởi đỉnh kề đã tô nên không cạnh nào nối hai đỉnh cùng màu. Tam giác A-B-C cần ba màu riêng nên mọi cách tô hợp lệ dùng ít nhất 3 màu; cách tô tìm được dùng đúng 3 nên tối thiểu.",
      "pseudo": "LẶP QUA từng đỉnh theo thứ tự:\n    màu chọn ← màu nhỏ nhất chưa dùng bởi đỉnh kề đã tô",
      "python": "ke = {\"A\": [\"B\", \"E\", \"C\"], \"B\": [\"A\", \"C\"], \"C\": [\"B\", \"D\", \"A\"],\n      \"D\": [\"C\", \"E\"], \"E\": [\"D\", \"A\"]}\nmau = {}\nfor v in \"ABCDE\":\n    da_dung = {mau[u] for u in ke[v] if u in mau}\n    c = 1\n    while c in da_dung:\n        c = c + 1\n    mau[v] = c\nprint(\"Màu:\", \", \".join(v + \"=\" + str(mau[v]) for v in \"ABCDE\"))\nprint(\"Số màu dùng:\", max(mau.values()), \"(tối thiểu vì tam giác A-B-C)\")",
      "scratch": "khi bấm cờ xanh\nnói [Tô từng đỉnh bằng màu nhỏ nhất chưa bị đỉnh kề đã tô dùng; thứ tự đỉnh ảnh hưởng số màu.]",
      "table": {
       "head": [
        "Đỉnh tô",
        "Màu kề đã dùng",
        "Màu chọn"
       ],
       "rows": [
        [
         "A",
         "—",
         "1"
        ],
        [
         "B",
         "1 (A)",
         "2"
        ],
        [
         "C",
         "2 (B), 1 (A)",
         "3"
        ],
        [
         "D",
         "3 (C)",
         "1"
        ],
        [
         "E",
         "1 (D), 1 (A)",
         "2"
        ]
       ]
      },
      "variant": "Tô màu bản đồ các tỉnh lân cận hoặc xếp lịch thi các môn có học sinh chung; thử đổi thứ tự đỉnh để thấy tham lam có thể tốn thêm màu."
     },
     "scenario": "Năm câu lạc bộ A, B, C, D, E cần xếp phòng theo buổi: hai câu lạc bộ có học sinh chung không được cùng buổi, vẽ thành cạnh. Cạnh nối A-B, B-C, C-D, D-E, E-A và A-C. Tô màu tham lam theo thứ tự A, B, C, D, E: A màu 1, B màu 2, C kề cả A và B nên màu 3, D kề C nên màu 1, E kề D và A nên màu 2. Ba màu đủ, và không thể ít hơn vì A, B, C nối đầy đủ với nhau cần ba màu riêng.",
     "slug": "to-mau-do-thi",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Tô màu tham lam với tập màu kề là bài đồ thị Python gọn của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Chặn dưới bằng tam giác và xếp lịch không trùng là lập luận tổ hợp thực tế."
      }
     ],
     "title": "Tô màu đồ thị — ít màu, kề nhau khác màu"
    },
    {
     "code": "5.13",
     "exercises": [
      {
       "hint": "Qua B: 2 − 4 = −2, ngắn hơn cạnh trực tiếp 5.",
       "level": "Dễ",
       "task": "Đồ thị S→A 5, S→B 2, B→A −4. Khoảng cách ngắn nhất tới A là bao nhiêu, qua đường nào?"
      },
      {
       "hint": "Dùng lại code bài mẫu; nhớ tối đa V − 1 vòng và dừng sớm khi không đổi.",
       "level": "Trung bình",
       "task": "Viết chương trình Python Bellman–Ford cho đồ thị tự chọn có cạnh âm, in khoảng cách từ nguồn."
      },
      {
       "hint": "Đường đơn giản qua mỗi đỉnh tối đa một lần nên tối đa V − 1 cạnh. Sau k vòng, mọi đường tối đa k cạnh đã đúng; sau V − 1 vòng mọi đường đơn giản đã đúng.",
       "level": "Nâng cao",
       "task": "Vì sao chỉ cần V − 1 vòng nới lỏng? Lập luận theo số cạnh của đường ngắn nhất đơn giản."
      },
      {
       "hint": "Đi vòng chu trình âm mãi làm khoảng cách giảm vô hạn, không có nhỏ nhất. Trong đổi tiền, chu trình âm theo log tỉ giá nghĩa là vòng đổi tiền sinh lời, cơ hội arbitrage.",
       "level": "Chuyên sâu",
       "task": "Chu trình âm làm bài toán đường ngắn nhất vô nghĩa thế nào, và ứng dụng đổi tiền tệ phát hiện cơ hội chênh lệch giá bằng nó ra sao?"
      }
     ],
     "goal": "Tìm đường ngắn nhất trong đồ thị có cạnh âm bằng cách nới lỏng mọi cạnh lặp lại V − 1 vòng, và phát hiện chu trình âm làm khoảng cách giảm vô hạn.",
     "grades": [
      5
     ],
     "links": [
      "5.4",
      "5.5",
      "5.8"
     ],
     "misconception": {
      "right": "Dijkstra dựa vào giả thiết cạnh không âm để chốt đỉnh gần nhất vĩnh viễn. Cạnh âm phá giả thiết đó: đỉnh đã chốt vẫn có thể rẻ hơn qua đường vòng, như A trong bài mẫu.",
      "wrong": "Dijkstra chạy được trên mọi đồ thị, cạnh âm chỉ là số âm bình thường."
     },
     "model": "bellmanFord",
     "predict": {
      "answer": 0,
      "explain": "Đường S→B→A dài 4 − 3 = 1, ngắn hơn cạnh trực tiếp 2. Cạnh âm làm đường vòng rẻ hơn đường thẳng.",
      "options": [
       "1, qua B: 4 + (−3)",
       "2, cạnh trực tiếp luôn thắng",
       "−1"
      ],
      "q": "Khoảng cách tạm tới A là 2 qua cạnh trực tiếp, tới B là 4, cạnh B→A dài −3. Khoảng cách đúng tới A là?"
     },
     "sample": {
      "formula": "Bellman–Ford nới lỏng E cạnh trong V − 1 vòng: O(V × E). Bài mẫu 4 đỉnh, 5 cạnh, tối đa 15 lần nới lỏng; vòng 2 đã không đổi nên dừng sớm.",
      "frames": [
       {
        "caption": "Cạnh B→A dài −3 là đoạn được giảm giá, phá giả thiết của Dijkstra.",
        "edges": [
         [
          "S",
          "A",
          "2"
         ],
         [
          "S",
          "B",
          "4"
         ],
         [
          "B",
          "A",
          "-3"
         ],
         [
          "A",
          "C",
          "2"
         ],
         [
          "B",
          "C",
          "5"
         ]
        ],
        "label": "Hình A — Đồ thị có cạnh âm B→A",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "C",
          "label": "C",
          "x": 540,
          "y": 175
         }
        ],
        "sub": {
         "A": "∞",
         "B": "∞",
         "C": "∞",
         "S": "0"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "activeEdges": [
         [
          "B",
          "A"
         ]
        ],
        "caption": "S→A cho 2, S→B cho 4, rồi B→A sửa A thành 4 − 3 = 1, A→C cho C bằng 3.",
        "edges": [
         [
          "S",
          "A",
          "2"
         ],
         [
          "S",
          "B",
          "4"
         ],
         [
          "B",
          "A",
          "-3"
         ],
         [
          "A",
          "C",
          "2"
         ],
         [
          "B",
          "C",
          "5"
         ]
        ],
        "label": "Hình B — Nới lỏng vòng 1: A sửa thành 1",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "C",
          "label": "C",
          "x": 540,
          "y": 175
         }
        ],
        "sub": {
         "A": "1",
         "B": "4",
         "C": "3",
         "S": "0"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Mọi cạnh đều thỏa khoảng cách đích không lớn hơn khoảng cách nguồn cộng trọng số.",
        "done": [
         0,
         1,
         2,
         3
        ],
        "edges": [
         [
          "S",
          "A",
          "2"
         ],
         [
          "S",
          "B",
          "4"
         ],
         [
          "B",
          "A",
          "-3"
         ],
         [
          "A",
          "C",
          "2"
         ],
         [
          "B",
          "C",
          "5"
         ]
        ],
        "label": "Hình C — Vòng 2 không còn cạnh nào nới lỏng được",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "C",
          "label": "C",
          "x": 540,
          "y": 175
         }
        ],
        "sub": {
         "A": "1",
         "B": "4",
         "C": "3",
         "S": "0"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "4 − 3 + 2 = 3, rẻ hơn mọi đường khác tới C.",
        "edges": [
         [
          "S",
          "A",
          "2"
         ],
         [
          "S",
          "B",
          "4"
         ],
         [
          "B",
          "A",
          "-3"
         ],
         [
          "A",
          "C",
          "2"
         ],
         [
          "B",
          "C",
          "5"
         ]
        ],
        "label": "Hình Z — Đường ngắn nhất tới C là S-B-A-C dài 3",
        "nodes": [
         {
          "id": "S",
          "label": "S",
          "x": 80,
          "y": 175
         },
         {
          "id": "A",
          "label": "A",
          "x": 300,
          "y": 80
         },
         {
          "id": "B",
          "label": "B",
          "x": 300,
          "y": 270
         },
         {
          "id": "C",
          "label": "C",
          "x": 540,
          "y": 175
         }
        ],
        "path": [
         "S",
         "B",
         "A",
         "C"
        ],
        "sub": {
         "A": "1",
         "B": "4",
         "C": "3",
         "S": "0"
        },
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "canh = S-A 2, S-B 4, B-A -3, A-C 2, B-C 5",
      "output": "Khoảng cách: S=0, A=1, B=4, C=3",
      "problem": "Đồ thị S→A 2, S→B 4, B→A −3, A→C 2, B→C 5. Tìm khoảng cách ngắn nhất từ S tới mọi đỉnh bằng Bellman–Ford.",
      "proof": "Đường ngắn nhất đơn giản qua tối đa V − 1 cạnh. Sau vòng k, khoảng cách đúng cho mọi đường dùng tối đa k cạnh đã được tìm, vì nới lỏng cạnh cuối của đường đó dùng khoảng cách đúng của phần đầu. Sau V − 1 = 3 vòng, khoảng cách là tối ưu: S 0, A 1, B 4, C 3. Còn nới lỏng được ở vòng V nghĩa là chu trình âm tới được.",
      "pseudo": "khoảng cách nguồn ← 0, còn lại ← ∞\nLẶP V − 1 vòng:\n    LẶP QUA từng cạnh u→v trọng số w:\n        NẾU dist[u] + w < dist[v]: dist[v] ← dist[u] + w\ncòn nới lỏng được: có chu trình âm",
      "python": "canh = [(\"S\", \"A\", 2), (\"S\", \"B\", 4), (\"B\", \"A\", -3), (\"A\", \"C\", 2), (\"B\", \"C\", 5)]\ndist = {\"S\": 0, \"A\": 999, \"B\": 999, \"C\": 999}\nfor _ in range(3):\n    doi = False\n    for u, v, w in canh:\n        if dist[u] + w < dist[v]:\n            dist[v] = dist[u] + w\n            doi = True\n    if not doi:\n        break\nprint(\"Khoảng cách:\", \", \".join(v + \"=\" + str(dist[v]) for v in \"SABC\"))",
      "scratch": "khi bấm cờ xanh\nnói [Nới lỏng mọi cạnh lặp lại V trừ 1 vòng; còn giảm được nữa là có chu trình âm.]",
      "table": {
       "head": [
        "Vòng",
        "Cạnh nới lỏng được",
        "Khoảng cách S, A, B, C"
       ],
       "rows": [
        [
         "0 (đầu)",
         "—",
         "0, ∞, ∞, ∞"
        ],
        [
         "1",
         "S→A, S→B, B→A, A→C",
         "0, 1, 4, 3"
        ],
        [
         "2",
         "Không cạnh nào",
         "0, 1, 4, 3"
        ],
        [
         "Kết luận",
         "Ổn định trước V − 1 vòng",
         "0, 1, 4, 3"
        ]
       ]
      },
      "variant": "Thêm cạnh C→B dài −6 tạo chu trình âm B→A→C→B: chạy thêm một vòng và quan sát khoảng cách vẫn giảm, kết luận không tồn tại đường ngắn nhất."
     },
     "scenario": "Đồ thị có cạnh âm: S→A dài 2, S→B dài 4, B→A dài −3 (đoạn đường được giảm giá), A→C dài 2, B→C dài 5. Dijkstra chốt A với khoảng cách 2 trước khi biết đường qua B rẻ hơn, cho đáp án sai. Bellman–Ford nới lỏng mọi cạnh lặp lại: vòng đầu đã sửa A thành 1 qua B và C thành 3. Sau tối đa V − 1 vòng, mọi đường ngắn nhất đơn giản đều đã được xét; còn nới lỏng được nữa nghĩa là có chu trình âm.",
     "slug": "bellman-ford",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Nới lỏng cạnh lặp vòng là bài đồ thị nâng cao của Bảng A, đối chiếu trực tiếp với Dijkstra."
      },
      {
       "bang": "M1",
       "why": "Đường vòng rẻ hơn nhờ cạnh âm và chặn V − 1 cạnh là lập luận tối ưu rõ ràng."
      }
     ],
     "title": "Bellman–Ford — đường ngắn nhất khi có cạnh âm"
    }
   ],
   "slug": "do-thi-duong-di",
   "status": "sau",
   "tag": "Bản đồ của mọi kết nối"
  },
  {
   "color": "#0891b2",
   "desc": "Tham lam, đổi tiền, ba lô, xếp lịch, quy hoạch động, dãy con tăng, khoảng cách chỉnh sửa, ghép cặp, ủ mô phỏng và đóng thùng: nghệ thuật chọn giải pháp tốt nhất.",
   "id": 6,
   "name": "Tối ưu & tham lam",
   "nodes": [
    {
     "code": "6.1",
     "exercises": [
      {
       "hint": "Tham lam chọn 7 trước, rồi chọn số lớn hơn trong hai số sau nhánh phải. Liệt kê 4 tổng để kiểm chứng.",
       "level": "Dễ",
       "task": "Cây ngã rẽ mới: tầng 1 trái 5, phải 7; sau trái chọn 1 hoặc 4, sau phải chọn 2 hoặc 3. Robot tham lam đi đường nào, được bao nhiêu sao? Đường đó có tối ưu không?"
      },
      {
       "hint": "Đừng chỉ so 9 với 6: hãy cộng cả đường trọn vẹn của mỗi nhánh rồi mới kết luận.",
       "level": "Trung bình",
       "task": "Tầng 1: trái 9, phải 6; sau trái chọn 1 hoặc 2, sau phải chọn 8 hoặc 5. Tính tổng tham lam, tổng tối ưu và chênh lệch. Giải thích vì sao nhánh trông ngon hơn lại thua."
      },
      {
       "hint": "Cho nhánh thắng ở tầng 1 dẫn tới hai số rất nhỏ, nhánh thua dẫn tới một số rất lớn ở tầng 2 — giống bài mẫu nhưng đổi số.",
       "level": "Nâng cao",
       "task": "Tự thiết kế một cây ngã rẽ 2 tầng mà tham lam thua tối ưu ít nhất 5 sao, nhưng số sao ở tầng 1 của hai nhánh chênh nhau không quá 2. Trình bày 4 tổng để chứng minh."
      },
      {
       "hint": "Liệt kê 8 đường bằng ba vòng lặp lồng nhau hoặc danh sách các đường; đếm so sánh khi cập nhật đường tốt nhất.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nhận cây ngã rẽ 3 tầng (8 đường) do em tự đặt số, chạy cả tham lam lẫn liệt kê toàn bộ, in hai tổng và số lần so sánh của mỗi cách. Nhận xét: thêm một tầng thì chi phí liệt kê và tham lam thay đổi thế nào?"
      }
     ],
     "goal": "Hiểu thuật toán tham lam: mỗi bước chọn phương án tốt nhất ngay lúc đó rồi chốt luôn, không xét lại. Biết tham lam nhanh và đơn giản nhưng chỉ đúng khi lựa chọn trước mắt không phá hỏng tương lai; muốn chắc chắn phải so với đáp án tối ưu thật (liệt kê hết hoặc quy hoạch động).",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.2",
      "6.3",
      "6.4",
      "6.5"
     ],
     "misconception": {
      "right": "Lựa chọn ở bước đầu quyết định cả những lựa chọn còn lại phía sau. Nhánh 8 sao dẫn tới tối đa 2 sao nữa (tổng 10), còn nhánh 6 sao mở ra 9 sao (tổng 15). Tham lam chỉ nhìn một bước, nên nó có thể tự khóa mình vào ngõ cụt nghèo sao.",
      "wrong": "Mỗi bước đều chọn cái lớn nhất thì tổng cuối cùng chắc chắn lớn nhất."
     },
     "model": "greedySteps",
     "predict": {
      "answer": 1,
      "explain": "Đã chốt nhánh trái 8 sao thì tầng hai chỉ còn 1 hoặc 2 sao, tổng cao nhất là 8 + 2 = 10. Số 9 nằm ở nhánh phải đã bị bỏ qua, không quay lại lấy được. Đường tối ưu 6 + 9 = 15 phải hi sinh 2 sao ở bước đầu.",
      "options": [
       "17 sao, vì 8 + 9 là hai số lớn nhất",
       "10 sao, vì sau nhánh 8 chỉ còn chọn được tối đa 2",
       "15 sao, bằng đường tối ưu"
      ],
      "q": "Robot tham lam chọn nhánh 8 sao ở tầng đầu. Tổng số sao cuối cùng của robot là bao nhiêu?"
     },
     "sample": {
      "formula": "Tham lam: chọn max ở từng tầng riêng lẻ → 8 rồi 2, tổng 10. Tối ưu: max trên mọi đường trọn vẹn → max{9, 10, 15, 13} = 15. Hai phép max này khác nhau vì lựa chọn tầng 1 làm thay đổi tập lựa chọn tầng 2.",
      "frames": [
       {
        "caption": "Bốn đường đi có thể: 8+1, 8+2, 6+9, 6+7. Chọn tầng 1 xong là khóa luôn hai lựa chọn của tầng 2.",
        "edges": [
         [
          "r",
          "l"
         ],
         [
          "r",
          "rgt"
         ],
         [
          "l",
          "l1"
         ],
         [
          "l",
          "l2"
         ],
         [
          "rgt",
          "r1"
         ],
         [
          "rgt",
          "r2"
         ]
        ],
        "hi": [
         1,
         2
        ],
        "items": [
         "Trái: 8 → rồi 1 hoặc 2",
         "Phải: 6 → rồi 9 hoặc 7"
        ],
        "label": "Hình A — Hai tầng ngã rẽ",
        "nodes": [
         {
          "id": "r",
          "label": "Xuất phát",
          "w": 130,
          "x": 310,
          "y": 40
         },
         {
          "id": "l",
          "label": "Trái 8",
          "w": 110,
          "x": 155,
          "y": 135
         },
         {
          "id": "rgt",
          "label": "Phải 6",
          "w": 110,
          "x": 465,
          "y": 135
         },
         {
          "id": "l1",
          "label": "1",
          "w": 70,
          "x": 80,
          "y": 235
         },
         {
          "id": "l2",
          "label": "2",
          "w": 70,
          "x": 230,
          "y": 235
         },
         {
          "id": "r1",
          "label": "9",
          "w": 70,
          "x": 390,
          "y": 235
         },
         {
          "id": "r2",
          "label": "7",
          "w": 70,
          "x": 540,
          "y": 235
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 290"
       },
       {
        "activeEdges": [
         [
          "r",
          "l"
         ]
        ],
        "caption": "Tham lam so 8 với 6 và chốt 8 ngay, không nhìn xem phía sau mỗi nhánh còn gì.",
        "edges": [
         [
          "r",
          "l"
         ],
         [
          "r",
          "rgt"
         ],
         [
          "l",
          "l1"
         ],
         [
          "l",
          "l2"
         ],
         [
          "rgt",
          "r1"
         ],
         [
          "rgt",
          "r2"
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "8 sao (đã chốt)",
         "6 sao (bỏ qua)",
         "9 sao phía sau nhánh phải: không tới được nữa"
        ],
        "label": "Hình B — Tham lam chốt nhánh 8",
        "nodes": [
         {
          "id": "r",
          "label": "Xuất phát",
          "w": 130,
          "x": 310,
          "y": 40
         },
         {
          "id": "l",
          "label": "Trái 8",
          "w": 110,
          "x": 155,
          "y": 135
         },
         {
          "id": "rgt",
          "label": "Phải 6",
          "w": 110,
          "x": 465,
          "y": 135
         },
         {
          "id": "l1",
          "label": "1",
          "w": 70,
          "x": 80,
          "y": 235
         },
         {
          "id": "l2",
          "label": "2",
          "w": 70,
          "x": 230,
          "y": 235
         },
         {
          "id": "r1",
          "label": "9",
          "w": 70,
          "x": 390,
          "y": 235
         },
         {
          "id": "r2",
          "label": "7",
          "w": 70,
          "x": 540,
          "y": 235
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 290"
       },
       {
        "caption": "Sau nhánh trái chỉ còn 1 hoặc 2: tham lam lấy 2, tổng 8 + 2 = 10 sao. Chỉ tốn 2 lần so sánh.",
        "hi": [
         2
        ],
        "items": [
         8,
         2,
         10
        ],
        "label": "Hình C — Tham lam ở tầng hai",
        "labels": [
         "8",
         "2",
         "tổng"
        ],
        "type": "bars"
       },
       {
        "caption": "Liệt kê hết 4 đường cho thấy đường phải thắng: hi sinh 2 sao ở bước đầu để nhận thêm 7 sao ở bước sau.",
        "hi": [
         2
        ],
        "items": [
         6,
         9,
         15
        ],
        "label": "Hình Z — Tối ưu thật: 6 + 9 = 15",
        "labels": [
         "6",
         "9",
         "tổng"
        ],
        "type": "bars"
       }
      ],
      "input": "tang1 = [8, 6]; tang2 = [[1, 2], [9, 7]] (tang2[0] là hai lựa chọn sau nhánh trái, tang2[1] sau nhánh phải)",
      "output": "Tham lam: 8 + 2 = 10 sao (2 lần so sánh)\nTối ưu: 6 + 9 = 15 sao (4 đường, 3 lần so sánh)\nChênh lệch: 5 sao",
      "problem": "Robot đi qua 2 tầng ngã rẽ, mỗi tầng chọn trái hoặc phải và không quay lui được. Tầng 1: trái 8 sao, phải 6 sao. Nếu đã đi trái, tầng 2 chọn 1 hoặc 2 sao; nếu đã đi phải, tầng 2 chọn 9 hoặc 7 sao. So sánh cách tham lam (mỗi tầng chọn số lớn hơn) với cách tối ưu thật.",
      "proof": "Liệt kê toàn bộ 4 đường: 8+1=9, 8+2=10, 6+9=15, 6+7=13. Đường lớn nhất là 6+9=15, nên đáp án tối ưu thật là 15 sao và tham lam thua đúng 5 sao. Đây là phản ví dụ chứng minh tham lam không luôn đúng: chỉ cần một trường hợp sai là đủ bác bỏ khẳng định 'tham lam luôn tối ưu'. Ngược lại, tham lam chỉ cần 2 lần so sánh (mỗi tầng một lần), trong khi liệt kê 4 đường cần 3 lần so sánh để tìm đường lớn nhất — tham lam nhanh hơn nhưng mạo hiểm hơn.",
      "pseudo": "THAM LAM:\n  nhánh ← nhánh có số sao lớn hơn ở tầng 1\n  chọn số lớn hơn trong hai lựa chọn của nhánh đó\n  tổng ← sao tầng 1 + sao tầng 2\nLIỆT KÊ (kiểm chứng):\n  tính tổng của cả 4 đường\n  đáp án tối ưu ← tổng lớn nhất",
      "python": "tang1 = [8, 6]\ntang2 = [[1, 2], [9, 7]]\n# Tham lam: moi tang chon so lon hon\nnhanh = 0 if tang1[0] >= tang1[1] else 1\nsao2 = max(tang2[nhanh])\ntham_lam = tang1[nhanh] + sao2\n# Toi uu that: liet ke ca 4 duong\ntot_nhat = 0\nduong_tot = None\nso_sanh = 0\nfor i in range(2):\n    for j in range(2):\n        tong = tang1[i] + tang2[i][j]\n        if duong_tot is not None:\n            so_sanh += 1\n        if tong > tot_nhat:\n            tot_nhat = tong\n            duong_tot = (tang1[i], tang2[i][j])\nprint(f\"Tham lam: {tang1[nhanh]} + {sao2} = {tham_lam} sao (2 lần so sánh)\")\nprint(f\"Tối ưu: {duong_tot[0]} + {duong_tot[1]} = {tot_nhat} sao (4 đường, {so_sanh} lần so sánh)\")\nprint(f\"Chênh lệch: {tot_nhat - tham_lam} sao\")",
      "scratch": "Tạo hai danh sách: «tang1» chứa 8, 6 và «tang2» chứa 1, 2, 9, 7 (hai mục đầu thuộc nhánh trái, hai mục sau thuộc nhánh phải). Khi bấm cờ xanh: nếu mục 1 của tang1 > mục 2 của tang1 thì đặt [nhanh] thành 1, nếu không đặt [nhanh] thành 2; nếu nhanh = 1 thì so sánh mục 1 và mục 2 của tang2, nếu nhanh = 2 thì so sánh mục 3 và mục 4; cộng hai số đã chọn vào biến [tong] rồi nói tong. Muốn kiểm chứng, cho nhân vật nói lần lượt 4 tổng 9, 10, 15, 13.",
      "table": {
       "head": [
        "Đường đi",
        "Tổng sao",
        "Ghi chú"
       ],
       "rows": [
        [
         "8 + 1",
         "9",
         ""
        ],
        [
         "8 + 2",
         "10",
         "Đường tham lam chọn"
        ],
        [
         "6 + 9",
         "15",
         "Tối ưu thật"
        ],
        [
         "6 + 7",
         "13",
         ""
        ],
        [
         "Chi phí",
         "Tham lam 2 so sánh",
         "Liệt kê 4 đường, 3 so sánh"
        ]
       ]
      },
      "variant": "Thêm tầng thứ ba: mỗi đường lại rẽ đôi, số đường tăng từ 4 lên 8, còn tham lam chỉ thêm đúng 1 lần so sánh. Với 10 tầng, liệt kê phải xét 2^10 = 1 024 đường trong khi tham lam chỉ so sánh 10 lần. Đó là lí do người ta vẫn dùng tham lam khi bài toán lớn — nhưng phải chứng minh được lựa chọn trước mắt không phá tương lai, như ở nút xếp lịch 6.4, hoặc chấp nhận đáp án gần đúng."
     },
     "scenario": "Robot nhặt sao phải đi qua hai tầng ngã rẽ và không được quay lui. Tầng đầu, nhánh trái có 8 sao, nhánh phải có 6 sao: chọn trái trông ngon hơn. Nhưng sau nhánh trái chỉ còn 1 hoặc 2 sao, còn sau nhánh phải có tới 9 sao. Chọn tốt nhất ngay trước mắt có chắc cho tổng tốt nhất không?",
     "slug": "tham-lam-tung-buoc",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A có dạng bài chọn phương án tốt nhất: phải phân biệt được khi nào tham lam đúng, khi nào cần liệt kê hoặc quy hoạch động, và biết tự dựng phản ví dụ để kiểm tra ý tưởng."
      },
      {
       "bang": "M1",
       "why": "Một phản ví dụ duy nhất bác bỏ một khẳng định 'luôn đúng' là tư duy chứng minh cốt lõi của toán: muốn nói tham lam luôn tối ưu thì phải chứng minh, muốn bác bỏ chỉ cần một trường hợp sai."
      },
      {
       "bang": "D1",
       "why": "Trong trò chơi Scratch, nhân vật chọn đường nhiều sao nhất ngay trước mắt có thể tự vào ngõ cụt; thiết kế màn chơi công bằng phải tính cả đường đi trọn vẹn."
      }
     ],
     "title": "Tham lam từng bước"
    },
    {
     "code": "6.2",
     "exercises": [
      {
       "hint": "5 = 4 + 1 và 8 = 4 + 4. Thử tìm cách 2 xu cho 5 đồng: hai xu lớn nhất cộng lại được bao nhiêu?",
       "level": "Dễ",
       "task": "Với xu 1, 3, 4, đổi 5 đồng và 8 đồng bằng tham lam. Mỗi trường hợp cần bao nhiêu xu, và có cách nào ít xu hơn không?"
      },
      {
       "hint": "Tính lần lượt từ x nhỏ tới lớn, mỗi ô chỉ dùng các ô đã tính. Đáp án tối ưu cho 10 đồng là 3 xu.",
       "level": "Trung bình",
       "task": "Điền bảng dp[0..10] cho xu 1, 3, 4 bằng tay theo công thức dp[x] = 1 + min(dp[x−1], dp[x−3], dp[x−4]). Đổi 10 đồng tối ưu cần mấy xu, gồm những xu nào? Tham lam cần mấy xu?"
      },
      {
       "hint": "Thử số tiền 8: tham lam lấy 6 trước rồi phải vá bằng hai xu 1. Kiểm tra các số tiền nhỏ hơn 8 trước khi kết luận 'nhỏ nhất'.",
       "level": "Nâng cao",
       "task": "Hệ xu 1, 4, 6: tìm một số tiền mà tham lam thua tối ưu, chứng minh bằng bảng dp hoặc liệt kê. Số tiền đó có phải là số tiền nhỏ nhất làm tham lam sai không?"
      },
      {
       "hint": "Dùng lại khung code bài mẫu, thay số tiền và danh sách xu; truy vết bằng mảng chon. Với 14 đồng, tham lam cần 5 xu còn tối ưu 4 xu.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python: với hệ xu và số tiền do người dùng nhập, in cách đổi tham lam, cách đổi tối ưu bằng DP và số chuyển đổi DP đã xét. Chạy thử với xu 1, 3, 4 số tiền 14 và xu 1, 2, 5, 10 số tiền 27, nhận xét khi nào tham lam trùng tối ưu."
      }
     ],
     "goal": "Hiểu bài toán đổi tiền ít xu nhất, thấy tham lam đúng hay sai phụ thuộc vào hệ mệnh giá, và biết dùng quy hoạch động dp[x] = 1 + min(dp[x − c]) để luôn tìm được đáp án tối ưu thật, kèm cách truy vết ra các xu đã dùng.",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.1",
      "6.5",
      "1.3"
     ],
     "misconception": {
      "right": "Với xu 1, 3, 4 và số tiền 6, tham lam cho 4 + 1 + 1 = 3 xu, trong khi 3 + 3 chỉ 2 xu. Tham lam chỉ đúng với một số hệ mệnh giá đặc biệt (như tiền thật 1, 2, 5, 10 rút gọn); muốn chắc chắn phải tính tối ưu bằng quy hoạch động.",
      "wrong": "Cứ lấy xu mệnh giá lớn nhất trước thì số xu luôn ít nhất, với mọi hệ mệnh giá."
     },
     "model": "coinChange",
     "predict": {
      "answer": 1,
      "explain": "Tham lam lấy 4 trước, còn 2 đồng chỉ lấy được 1 + 1, tổng 3 xu. Đáp án tối ưu là 3 + 3 = 2 xu: bỏ qua xu 4 trông 'ngon' nhất lại thắng.",
      "options": [
       "2 xu",
       "3 xu",
       "4 xu"
      ],
      "q": "Đổi 6 đồng bằng xu 1, 3, 4 theo cách tham lam (lấy xu lớn nhất còn vừa trước) cần bao nhiêu xu?"
     },
     "sample": {
      "formula": "dp[0] = 0; dp[x] = 1 + min{ dp[x − c] : c là mệnh giá, c ≤ x }. Với x = 6: dp[6] = 1 + min(dp[5], dp[3], dp[2]) = 1 + min(2, 1, 2) = 2, và xu cuối cùng tốt nhất là 3 vì dp[3] = 1 nhỏ nhất.",
      "frames": [
       {
        "caption": "Mỗi mệnh giá dùng bao nhiêu xu cũng được. Mục tiêu: tổng đúng 6 với số xu ít nhất.",
        "coins": [
         1,
         3,
         4
        ],
        "hi": [
         2
        ],
        "items": [
         "Xu 1",
         "Xu 3",
         "Xu 4",
         "Cần đổi: 6 đồng"
        ],
        "label": "Hình A — Xu và số tiền cần đổi",
        "note": "Cần đổi 6 đồng",
        "type": "coins"
       },
       {
        "caption": "Xu lớn nhất vừa 6 là 4. Lấy xong còn 2 đồng, mà không có xu 2.",
        "coins": [
         4
        ],
        "hi": [
         0
        ],
        "items": [
         "Đã lấy: 4",
         "Còn lại: 2"
        ],
        "label": "Hình B — Tham lam lấy xu 4",
        "note": "Đã lấy xu 4 · còn lại 2",
        "type": "coins"
       },
       {
        "caption": "Phần còn lại 2 buộc phải trả bằng 1 + 1. Tham lam xong với 3 xu và không quay lui sửa được.",
        "coins": [
         4,
         1,
         1
        ],
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         "4",
         "1",
         "1",
         "Tổng 3 xu"
        ],
        "label": "Hình C — Tham lam vá bằng xu 1",
        "note": "Tham lam: 3 xu",
        "type": "coins"
       },
       {
        "caption": "Quy hoạch động xét mọi xu cuối cùng có thể và kết luận 2 xu là ít nhất, đạt được bằng 3 + 3.",
        "coins": [
         3,
         3
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         "3",
         "3",
         "Tổng 2 xu",
         "dp[6] = 2"
        ],
        "label": "Hình Z — Tối ưu: 3 + 3",
        "note": "Tối ưu: 2 xu · dp[6] = 2",
        "type": "coins"
       }
      ],
      "input": "xu = [1, 3, 4], so_tien = 6",
      "output": "Tham lam: [4, 1, 1] — 3 xu\nTối ưu (DP): [3, 3] — 2 xu\nBảng dp: [0, 1, 2, 1, 1, 2, 2]\nDP xét 13 chuyển đổi",
      "problem": "Có các xu mệnh giá 1, 3, 4 (mỗi loại không giới hạn số lượng). Đổi đúng 6 đồng sao cho số xu ít nhất. So sánh cách tham lam lấy xu lớn nhất trước với đáp án tối ưu tính bằng quy hoạch động.",
      "proof": "Bảng dp tính từ nhỏ tới lớn: dp[0]=0, dp[1]=1 (xu 1), dp[2]=2 (1+1), dp[3]=1 (xu 3), dp[4]=1 (xu 4), dp[5]=2 (1+min(dp[4],dp[2],dp[1])=1+1=2, chẳng hạn 4+1), dp[6]=2. Vì dp[x] xét mọi lựa chọn cho xu cuối cùng và dùng đáp án tối ưu của phần tiền còn lại, dp[6]=2 là tối ưu thật; truy vết: 6 dùng xu 3, còn 3 dùng xu 3. Kiểm chứng độc lập: 1 xu tối đa được 4 < 6 nên cần ít nhất 2 xu, và 3 + 3 đạt đúng 2 xu. Tham lam dùng 3 xu nên thua. DP xét 13 chuyển đổi (mỗi số tiền x từ 1 tới 6 thử các xu không vượt x: 1+1+2+3+3+3 = 13).",
      "pseudo": "dp[0] ← 0\nLặp x từ 1 tới so_tien:\n  dp[x] ← vô cùng\n  Lặp qua từng mệnh giá c ≤ x:\n    nếu dp[x − c] + 1 < dp[x] thì dp[x] ← dp[x − c] + 1, ghi nhớ xu c\nTruy vết từ so_tien ngược về 0 để lấy các xu đã dùng",
      "python": "xu = [1, 3, 4]\nso_tien = 6\n# Tham lam: lay xu lon nhat con vua truoc\ncon_lai = so_tien\ntham_lam = []\nfor c in sorted(xu, reverse=True):\n    while con_lai >= c:\n        tham_lam.append(c)\n        con_lai -= c\n# Quy hoach dong: dp[x] = so xu it nhat doi x dong\ndp = [0] + [999] * so_tien\nchon = [None] * (so_tien + 1)\nchuyen_doi = 0\nfor x in range(1, so_tien + 1):\n    for c in xu:\n        if c <= x:\n            chuyen_doi += 1\n            if dp[x - c] + 1 < dp[x]:\n                dp[x] = dp[x - c] + 1\n                chon[x] = c\n# Truy vet cac xu da dung\ntoi_uu = []\nx = so_tien\nwhile x > 0:\n    toi_uu.append(chon[x])\n    x -= chon[x]\nprint(f\"Tham lam: {tham_lam} — {len(tham_lam)} xu\")\nprint(f\"Tối ưu (DP): {toi_uu} — {len(toi_uu)} xu\")\nprint(f\"Bảng dp: {dp}\")\nprint(f\"DP xét {chuyen_doi} chuyển đổi\")",
      "scratch": "Tạo danh sách «dp» có 7 mục (Scratch đếm từ 1 nên mục 1 ứng với số tiền 0, mục x+1 ứng với số tiền x) và danh sách «xu» chứa 1, 3, 4. Đặt mục 1 của dp thành 0. Lặp x từ 1 tới 6: đặt [tot] thành 99; lặp qua từng mệnh giá c trong xu, nếu c ≤ x và mục (x−c+1) của dp + 1 < tot thì đặt tot thành giá trị đó; thay thế mục (x+1) của dp bằng tot. Cuối cùng nói mục 7 của dp (đáp án 2). Chú ý lệch chỉ số +1 là chỗ dễ sai nhất khi chuyển từ Python sang Scratch.",
      "table": {
       "head": [
        "Số tiền x",
        "dp[x] (ít xu nhất)",
        "Một cách đạt được"
       ],
       "rows": [
        [
         "0",
         "0",
         "—"
        ],
        [
         "1",
         "1",
         "1"
        ],
        [
         "2",
         "2",
         "1 + 1"
        ],
        [
         "3",
         "1",
         "3"
        ],
        [
         "4",
         "1",
         "4"
        ],
        [
         "5",
         "2",
         "4 + 1"
        ],
        [
         "6",
         "2",
         "3 + 3 (tham lam: 4 + 1 + 1 = 3 xu)"
        ]
       ]
      },
      "variant": "Đổi 10 đồng với cùng xu 1, 3, 4: tham lam cho 4 + 4 + 1 + 1 = 4 xu, tối ưu là 4 + 3 + 3 = 3 xu. Nhưng với mệnh giá kiểu tiền thật rút gọn 1, 2, 5, 10, đổi 27 đồng tham lam cho 10 + 10 + 5 + 2 = 4 xu và đó cũng là tối ưu. Bài học: không kết luận tham lam đúng hay sai chỉ từ một hệ mệnh giá — hãy kiểm chứng bằng DP trên nhiều số tiền."
     },
     "scenario": "Máy bán hàng tự động ở một nước lạ chỉ có xu 1, 3 và 4. Cần trả lại 6 đồng: nhân viên tham lam lấy xu lớn nhất trước — 4, còn 2 lấy 1, còn 1 lấy 1 — tổng 3 xu. Một bạn nhỏ chỉ cần 2 xu 3 + 3. Cùng một bài toán, vì sao cách lấy xu lớn nhất trước lại thua?",
     "slug": "doi-tien-it-xu-nhat",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đổi tiền ít xu nhất là dạng bài quy hoạch động kinh điển của bảng A: lập bảng dp, truy vết đáp án và phân biệt được trường hợp tham lam đúng/sai theo dữ liệu."
      },
      {
       "bang": "M1",
       "why": "Chứng minh 'ít nhất 2 xu' bằng chặn dưới (một xu tối đa 4 < 6) rồi chỉ ra cách đạt đúng chặn đó là tư duy tối ưu của toán: chặn dưới + xây dựng đạt chặn = tối ưu."
      }
     ],
     "title": "Đổi tiền ít xu nhất"
    },
    {
     "code": "6.3",
     "exercises": [
      {
       "hint": "Tỉ lệ lần lượt khoảng 2,33; 2,25; 2,00; 2,17. Với 7 kg, hai món đầu tiên trong thứ tự vừa khít ba lô.",
       "level": "Dễ",
       "task": "Tính tỉ lệ điểm/kg của bốn món đồ trong bài mẫu và xếp thứ tự tham lam xét các món. Nếu ba lô chỉ chịu 7 kg, tham lam lấy món nào, được mấy điểm?"
      },
      {
       "hint": "Ứng viên mạnh là đèn pin + máy tính bảng = 9 kg. Tham lam vẫn dừng ở đèn pin + sách.",
       "level": "Trung bình",
       "task": "Ba lô chịu 9 kg, bốn món đồ như bài mẫu. Liệt kê các cách chọn vừa ba lô và tìm cách tối ưu. Tham lam theo tỉ lệ được bao nhiêu điểm, thua tối ưu mấy điểm?"
      },
      {
       "hint": "Khi cắt được, phần sức chứa thừa 3 kg lấy đúng nửa máy tính bảng. Khi không cắt được, phần thừa đó bị bỏ phí.",
       "level": "Nâng cao",
       "task": "Giải thích vì sao tham lam theo tỉ lệ là tối ưu nếu đồ vật cắt nhỏ được (lấy một phần của món), nhưng không còn đúng khi mỗi món phải lấy nguyên. Dùng số liệu bài mẫu: chặn trên phân số 22,5 và đáp án nguyên 22 nói lên điều gì?"
      },
      {
       "hint": "5 món có 32 tập con, tối ưu 23 điểm. 30 món có 2^30 ≈ 1 tỉ tập con — cần quy hoạch động thay cho liệt kê.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python liệt kê toàn bộ tập con cho n món đồ bất kì bằng mặt nạ bit, in cách chọn tối ưu. Thử với 5 món (thêm máy ảnh 2 kg — 6 điểm, sức chứa 10 kg) và cho biết chương trình xét bao nhiêu tập con. Nếu có 30 món thì liệt kê toàn bộ còn khả thi không, vì sao?"
      }
     ],
     "goal": "Hiểu bài toán ba lô 0/1: mỗi món hoặc lấy nguyên hoặc bỏ, tổng khối lượng không vượt sức chứa, tổng giá trị lớn nhất. Biết tham lam theo tỉ lệ giá trị/khối lượng có thể thua vì phần sức chứa còn thừa bị lãng phí, và biết kiểm chứng tối ưu bằng liệt kê toàn bộ (brute force) khi số món ít, quy hoạch động khi số món nhiều.",
     "grades": [
      5
     ],
     "links": [
      "6.1",
      "6.5",
      "4.5"
     ],
     "misconception": {
      "right": "Đèn pin (7/3 ≈ 2,33 điểm/kg) và sách (9/4 = 2,25) có tỉ lệ cao nhất, nhưng lấy cả hai chỉ nặng 7 kg, thừa 3 kg không món nào còn vừa, tổng 16 điểm. Sách + máy tính bảng lấp đầy đúng 10 kg được 22 điểm. Tỉ lệ cao mà để thừa chỗ thì vẫn thua — vì đồ vật không cắt nhỏ ra được.",
      "wrong": "Cứ lấy món có tỉ lệ điểm trên mỗi ki-lô cao nhất trước thì tổng điểm chắc chắn cao nhất."
     },
     "model": "knapsack",
     "predict": {
      "answer": 1,
      "explain": "Đèn pin + sách = 7 kg, 16 điểm, thừa 3 kg không món nào vừa nữa. Cách tối ưu sách + máy tính bảng = 10 kg, 22 điểm. Tham lam thua 6 điểm vì 3 kg sức chứa bị bỏ phí.",
      "options": [
       "16 điểm và đã tối ưu",
       "16 điểm nhưng chưa tối ưu",
       "22 điểm và đã tối ưu"
      ],
      "q": "Tham lam theo tỉ lệ điểm/kg lấy đèn pin rồi sách, ba lô còn thừa 3 kg. Tổng điểm của cách tham lam là bao nhiêu, và đã tối ưu chưa?"
     },
     "sample": {
      "formula": "Tỉ lệ = điểm / kg: đèn pin 7/3 ≈ 2,33; sách 9/4 = 2,25; máy tính bảng 13/6 ≈ 2,17; bình nước 10/5 = 2,00. Mục tiêu tối ưu: max tổng điểm với ràng buộc tổng kg ≤ 10. Nếu đồ cắt nhỏ được (ba lô phân số), tham lam theo tỉ lệ cho 16 + (3/6)·13 = 22,5 điểm — đó là chặn trên, và đáp án nguyên 22 nằm ngay dưới chặn này.",
      "frames": [
       {
        "caption": "Mỗi món hoặc lấy nguyên hoặc bỏ. Tổng khối lượng các món đã lấy không được vượt 10 kg.",
        "head": [
         "Món",
         "Khối lượng",
         "Điểm"
        ],
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "Đèn pin 3kg·7đ",
         "Sách 4kg·9đ",
         "Bình nước 5kg·10đ",
         "Máy tính bảng 6kg·13đ"
        ],
        "label": "Hình A — Bốn món đồ, ba lô 10 kg",
        "rows": [
         [
          "Đèn pin",
          "3 kg",
          7
         ],
         [
          "Sách",
          "4 kg",
          9
         ],
         [
          "Bình nước",
          "5 kg",
          10
         ],
         [
          "Máy tính bảng",
          "6 kg",
          13
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Tham lam xét món theo thứ tự tỉ lệ giảm dần: đèn pin trước, rồi sách, máy tính bảng, bình nước.",
        "head": [
         "Thứ tự tỉ lệ",
         "Điểm/kg"
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         "Đèn pin 2,33",
         "Sách 2,25",
         "Máy tính bảng 2,17",
         "Bình nước 2,00"
        ],
        "label": "Hình B — Xếp theo tỉ lệ điểm/kg",
        "rows": [
         [
          "Đèn pin",
          "2,33"
         ],
         [
          "Sách",
          "2,25"
         ],
         [
          "Máy tính bảng",
          "2,17"
         ],
         [
          "Bình nước",
          "2,00"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Đã dùng 7 kg được 16 điểm, còn thừa 3 kg: máy tính bảng 6 kg và bình nước 5 kg đều không vừa nữa. Phần thừa bị bỏ phí.",
        "hi": [
         1
        ],
        "items": [
         7,
         3
        ],
        "label": "Hình C — Tham lam lấy đèn pin + sách",
        "labels": [
         "điểm",
         "kg còn thừa"
        ],
        "type": "bars"
       },
       {
        "bins": [
         {
          "items": [
           "Sách 4 kg · 9đ",
           "Máy tính bảng 6 kg · 13đ"
          ],
          "label": "Ba lô 10 kg",
          "total": "10 kg · 22 điểm"
         }
        ],
        "caption": "Lấp đầy đúng 10 kg, đạt 22 điểm — hơn tham lam 6 điểm. Liệt kê 16 tập con xác nhận không cách nào hơn.",
        "hi": [
         0
        ],
        "items": [
         "Sách 4kg · 9đ",
         "Máy tính bảng 6kg · 13đ",
         "Tổng 10kg · 22 điểm"
        ],
        "label": "Hình Z — Tối ưu: sách + máy tính bảng",
        "type": "bins"
       }
      ],
      "input": "suc_chua = 10; do_vat = [(Đèn pin, 3, 7), (Sách, 4, 9), (Bình nước, 5, 10), (Máy tính bảng, 6, 13)] (tên, kg, điểm)",
      "output": "Tham lam theo tỉ lệ: Đèn pin + Sách — 7 kg, 16 điểm\nTối ưu: Sách + Máy tính bảng — 10 kg, 22 điểm\nBrute force xét 16 tập con, 10 tập không vượt sức chứa (kể cả tập rỗng)",
      "problem": "Ba lô chịu tối đa 10 kg. Bốn món đồ: đèn pin 3 kg — 7 điểm, sách 4 kg — 9 điểm, bình nước 5 kg — 10 điểm, máy tính bảng 6 kg — 13 điểm. Mỗi món lấy tối đa một lần, không cắt nhỏ. Chọn các món để tổng điểm lớn nhất. So sánh tham lam theo tỉ lệ điểm/kg với tối ưu thật liệt kê toàn bộ 16 tập con.",
      "proof": "Bốn món có 2^4 = 16 tập con. Liệt kê toàn bộ: 10 tập không vượt 10 kg (kể cả tập rỗng), trong đó tốt nhất là sách + máy tính bảng = 10 kg, 22 điểm; các ứng viên gần nhất là đèn pin + máy tính bảng 20 điểm, sách + bình nước 19 điểm, đèn pin + bình nước 17 điểm, đèn pin + sách 16 điểm. Vì đã xét mọi khả năng, 22 là tối ưu thật và tham lam theo tỉ lệ thua 6 điểm. Kiểm chứng bằng chặn trên phân số: ngay cả khi được cắt máy tính bảng lấy nửa chiếc, tổng cũng chỉ 22,5, nên đáp án nguyên không thể vượt 22 — khớp với liệt kê.",
      "pseudo": "THAM LAM THEO TỈ LỆ:\n  sắp xếp đồ theo điểm/kg giảm dần\n  duyệt từng món: còn vừa ba lô thì lấy\nLIỆT KÊ TOÀN BỘ (kiểm chứng):\n  với mỗi tập con trong 16 tập con:\n    nếu tổng kg ≤ 10 và tổng điểm > kỉ lục thì ghi nhận kỉ lục",
      "python": "ten = [\"Đèn pin\", \"Sách\", \"Bình nước\", \"Máy tính bảng\"]\nnang = [3, 4, 5, 6]\nđiểm = [7, 9, 10, 13]\nsuc_chua = 10\n# Tham lam theo ti le điểm/kg\nti_le = [điểm[i] / nang[i] for i in range(4)]\nthu_tu = sorted(range(4), key=lambda i: ti_le[i], reverse=True)\nchon_tham = []\ndung = 0\ntong_tham = 0\nfor i in thu_tu:\n    if dung + nang[i] <= suc_chua:\n        chon_tham.append(ten[i])\n        dung += nang[i]\n        tong_tham += điểm[i]\n# Liet ke toan bo 16 tap con bang mat na bit\nki_luc = 0\nchon_tot = []\nnang_tot = 0\nvua = 0\nfor mat_na in range(16):\n    tong_kg = 0\n    tong_điểm = 0\n    chon = []\n    for i in range(4):\n        if mat_na & (1 << i):\n            tong_kg += nang[i]\n            tong_điểm += điểm[i]\n            chon.append(ten[i])\n    if tong_kg <= suc_chua:\n        vua += 1\n        if tong_điểm > ki_luc:\n            ki_luc = tong_điểm\n            chon_tot = chon\n            nang_tot = tong_kg\nprint(f\"Tham lam theo tỉ lệ: {' + '.join(chon_tham)} — {dung} kg, {tong_tham} điểm\")\nprint(f\"Tối ưu: {' + '.join(chon_tot)} — {nang_tot} kg, {ki_luc} điểm\")\nprint(f\"Brute force xét 16 tập con, {vua} tập không vượt sức chứa (kể cả tập rỗng)\")",
      "scratch": "Tạo ba danh sách song song: «ten» (Đèn pin, Sách, Bình nước, Máy tính bảng), «nang» (3, 4, 5, 6), «điểm» (7, 9, 10, 13). Tham lam: xét các món theo thứ tự đã sắp tỉ lệ (1, 2, 4, 3), nếu [da_dung] + mục tương ứng của nang ≤ 10 thì cộng khối lượng và điểm. Liệt kê: dùng bốn vòng lặp lồng nhau, mỗi biến a, b, c, d chạy 0 rồi 1 (lấy hay không lấy từng món) — 16 tổ hợp; tính tổng kg và điểm của tổ hợp, nếu vừa ba lô và điểm cao hơn biến [ki_luc] thì cập nhật ki_luc. Cuối cùng nói ki_luc (22).",
      "table": {
       "head": [
        "Cách chọn",
        "Khối lượng",
        "Điểm",
        "Ghi chú"
       ],
       "rows": [
        [
         "Đèn pin + Sách",
         "7 kg",
         "16",
         "Tham lam theo tỉ lệ, thừa 3 kg"
        ],
        [
         "Đèn pin + Bình nước",
         "8 kg",
         "17",
         ""
        ],
        [
         "Sách + Bình nước",
         "9 kg",
         "19",
         ""
        ],
        [
         "Đèn pin + Máy tính bảng",
         "9 kg",
         "20",
         ""
        ],
        [
         "Sách + Máy tính bảng",
         "10 kg",
         "22",
         "Tối ưu thật"
        ],
        [
         "Cả bốn món",
         "18 kg",
         "39",
         "Vượt sức chứa, không hợp lệ"
        ]
       ]
      },
      "variant": "Đổi sức chứa thành 8 kg: tham lam vẫn lấy đèn pin + sách = 16 điểm, tối ưu là đèn pin + bình nước = 8 kg, 17 điểm — tham lam vẫn thua nhưng chỉ 1 điểm. Tăng sức chứa lên 12 kg thì tham lam lấy đèn pin + sách + bình nước = 12 kg, 26 điểm và lần này trùng tối ưu. Thêm món thứ năm máy ảnh 2 kg — 6 điểm (tỉ lệ 3,00 cao nhất): tham lam đạt 22 điểm, tối ưu thật là đèn pin + bình nước + máy ảnh = 23 điểm. Mỗi lần đổi dữ liệu, kết luận tham lam đúng hay sai phải kiểm chứng lại từ đầu."
     },
     "scenario": "Ba lô đi dã ngoại chịu được tối đa 10 kg. Bốn món đồ tranh nhau chỗ: đèn pin 3 kg được 7 điểm hữu ích, sách 4 kg được 9 điểm, bình nước 5 kg được 10 điểm, máy tính bảng 6 kg được 13 điểm. Chọn món nào để tổng điểm cao nhất mà ba lô không quá nặng? Chọn theo cảm tính 'món nào đáng nhất mỗi ki-lô' có chắc thắng không?",
     "slug": "ba-lo-chon-do",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Ba lô 0/1 là bài tối ưu kinh điển của bảng A: liệt kê tập con bằng mặt nạ bit khi n nhỏ, quy hoạch động theo sức chứa khi n lớn, và luôn kiểm chứng tham lam bằng đáp án tối ưu thật."
      },
      {
       "bang": "M1",
       "why": "Chặn trên phân số 22,5 chứng minh đáp án nguyên không thể vượt 22 là tư duy chặn trên — xây dựng đạt chặn trong tối ưu tổ hợp."
      },
      {
       "bang": "D1",
       "why": "Túi đồ nhân vật trong trò chơi Scratch cũng có giới hạn sức chứa: chọn vật phẩm nào mang theo là bài toán ba lô ngay trong thiết kế trò chơi."
      }
     ],
     "title": "Ba lô chọn đồ"
    },
    {
     "code": "6.4",
     "exercises": [
      {
       "hint": "Thứ tự kết thúc: A, C, B, D, E, F (D và E cùng kết thúc 12 giờ). Chọn buổi bắt đầu không sớm hơn giờ phòng trống.",
       "level": "Dễ",
       "task": "Sáu buổi đăng kí: A 8–9, B 8–11, C 9–10, D 10–12, E 11–12, F 12–13. Sắp xếp theo giờ kết thúc rồi chạy thuật toán bằng tay: lịch chọn gồm những buổi nào?"
      },
      {
       "hint": "Buổi dài nhất là A 4 giờ. Sau khi chọn A, chỉ còn E và G xếp được.",
       "level": "Trung bình",
       "task": "Với dữ liệu bài mẫu, chạy tham lam 'dài nhất trước' (mỗi lần chọn buổi dài nhất còn không trùng với các buổi đã chọn). Được bao nhiêu buổi? Vì sao tiêu chí này thua kết thúc sớm nhất?"
      },
      {
       "hint": "Thử A 8–11, B 10–12 (ngắn nhất, 2 giờ), C 11–14: ngắn nhất trước chọn B rồi không xếp thêm được buổi nào, trong khi A + C được 2 buổi.",
       "level": "Nâng cao",
       "task": "Một bạn đề xuất tiêu chí 'ngắn nhất trước'. Hãy tìm dữ liệu mà tiêu chí này thua tối ưu, hoặc chứng minh nó luôn đúng. Gợi ý: một buổi rất ngắn nằm giữa hai buổi dài có thể chặn cả hai."
      },
      {
       "hint": "100 buổi có 2^100 tập con, không máy nào liệt kê nổi; tham lam chỉ sắp xếp rồi duyệt một lượt.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python đọc danh sách buổi (mã, bắt đầu, kết thúc), in lịch theo thuật toán kết thúc sớm nhất và kiểm chứng bằng liệt kê toàn bộ khi số buổi ≤ 15. Giải thích vì sao khi số buổi lên 100, liệt kê toàn bộ không còn dùng được nhưng thuật toán tham lam vẫn chạy tức thì."
      }
     ],
     "goal": "Hiểu bài toán xếp lịch nhiều hoạt động nhất không trùng nhau và thuật toán tham lam tối ưu của nó: sắp xếp theo giờ kết thúc tăng dần, duyệt và chọn buổi bắt đầu không sớm hơn giờ kết thúc của buổi đã chọn cuối cùng. Biết vì sao tiêu chí 'kết thúc sớm nhất' đúng còn 'bắt đầu sớm nhất' và 'dài nhất trước' thì sai.",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.1",
      "2.6",
      "6.5"
     ],
     "misconception": {
      "right": "Buổi triển lãm bắt đầu sớm nhất (8 giờ) và dài nhất (4 giờ) nhưng chiếm phòng tới 12 giờ, chặn mất ba buổi ngắn 9–10, 10–11, 11–12. Tiêu chí đúng là kết thúc sớm nhất: buổi xong sớm để lại nhiều thời gian nhất cho các buổi còn lại.",
      "wrong": "Ưu tiên buổi bắt đầu sớm nhất (hoặc buổi dài nhất) thì xếp được nhiều buổi nhất."
     },
     "model": "intervalSchedule",
     "predict": {
      "answer": 1,
      "explain": "Sắp xếp theo giờ kết thúc: B xong lúc 10 giờ là sớm nhất nên được chọn đầu tiên, dù A bắt đầu sớm hơn. Chọn B để lại toàn bộ thời gian từ 10 giờ trở đi cho các buổi sau.",
      "options": [
       "A Triển lãm 8–12, vì bắt đầu sớm nhất",
       "B Đọc sách 9–10, vì kết thúc sớm nhất",
       "E Robot 12–14, vì bắt đầu đúng giữa buổi"
      ],
      "q": "Theo thuật toán kết thúc sớm nhất, buổi đầu tiên được chọn vào lịch là buổi nào?"
     },
     "sample": {
      "formula": "Sắp xếp các buổi theo giờ kết thúc tăng dần; chọn buổi đầu tiên; sau đó chọn buổi tiếp theo có giờ bắt đầu ≥ giờ kết thúc của buổi vừa chọn. Chi phí: sắp xếp O(n log n) + duyệt một lượt O(n). Với 7 buổi, thuật toán xét đúng 7 buổi sau khi sắp xếp.",
      "frames": [
       {
        "caption": "Buổi A dài 4 giờ chồng lên cả B, C, D. Chọn A là mất ba buổi ngắn.",
        "events": [
         {
          "end": 12,
          "label": "A Triển lãm",
          "selected": false,
          "start": 8
         },
         {
          "end": 10,
          "label": "B Đọc sách",
          "selected": false,
          "start": 9
         },
         {
          "end": 11,
          "label": "C Kể chuyện",
          "selected": false,
          "start": 10
         },
         {
          "end": 12,
          "label": "D Cờ vua",
          "selected": false,
          "start": 11
         },
         {
          "end": 14,
          "label": "E Robot",
          "selected": false,
          "start": 12
         },
         {
          "end": 15,
          "label": "F Âm nhạc",
          "selected": false,
          "start": 13
         },
         {
          "end": 16,
          "label": "G Khoa học",
          "selected": false,
          "start": 14
         }
        ],
        "hi": [],
        "items": [
         "A 8–12",
         "B 9–10",
         "C 10–11",
         "D 11–12",
         "E 12–14",
         "F 13–15",
         "G 14–16"
        ],
        "label": "Hình A — Bảy buổi đăng kí",
        "max": 16,
        "min": 8,
        "type": "timeline"
       },
       {
        "caption": "Thứ tự xét: B, C, D, A, E, F, G. Buổi kết thúc sớm nhất được xét và chọn trước.",
        "events": [
         {
          "end": 12,
          "label": "A Triển lãm",
          "selected": false,
          "start": 8
         },
         {
          "end": 10,
          "label": "B Đọc sách",
          "selected": true,
          "start": 9
         },
         {
          "end": 11,
          "label": "C Kể chuyện",
          "selected": false,
          "start": 10
         },
         {
          "end": 12,
          "label": "D Cờ vua",
          "selected": false,
          "start": 11
         },
         {
          "end": 14,
          "label": "E Robot",
          "selected": false,
          "start": 12
         },
         {
          "end": 15,
          "label": "F Âm nhạc",
          "selected": false,
          "start": 13
         },
         {
          "end": 16,
          "label": "G Khoa học",
          "selected": false,
          "start": 14
         }
        ],
        "hi": [
         1
        ],
        "items": [
         "B kết thúc 10",
         "C kết thúc 11",
         "D kết thúc 12",
         "A kết thúc 12",
         "E kết thúc 14",
         "F kết thúc 15",
         "G kết thúc 16"
        ],
        "label": "Hình B — Sắp xếp theo giờ kết thúc",
        "max": 16,
        "min": 8,
        "type": "timeline"
       },
       {
        "caption": "B xong 10 giờ, C bắt đầu đúng 10 giờ nên chọn được; tương tự D. A bắt đầu 8 giờ, sớm hơn giờ phòng trống 12 giờ nên bị loại.",
        "events": [
         {
          "end": 12,
          "label": "A Triển lãm",
          "selected": false,
          "start": 8
         },
         {
          "end": 10,
          "label": "B Đọc sách",
          "selected": true,
          "start": 9
         },
         {
          "end": 11,
          "label": "C Kể chuyện",
          "selected": true,
          "start": 10
         },
         {
          "end": 12,
          "label": "D Cờ vua",
          "selected": true,
          "start": 11
         },
         {
          "end": 14,
          "label": "E Robot",
          "selected": false,
          "start": 12
         },
         {
          "end": 15,
          "label": "F Âm nhạc",
          "selected": false,
          "start": 13
         },
         {
          "end": 16,
          "label": "G Khoa học",
          "selected": false,
          "start": 14
         }
        ],
        "hi": [
         1,
         2,
         3
        ],
        "items": [
         "B 9–10 ✓",
         "C 10–11 ✓",
         "D 11–12 ✓",
         "A 8–12 ✗ trùng"
        ],
        "label": "Hình C — Chọn B, C, D nối tiếp",
        "max": 16,
        "min": 8,
        "type": "timeline"
       },
       {
        "caption": "Tiếp tục: E 12–14 chọn được, F 13–15 trùng E nên bỏ, G 14–16 chọn được. Tổng 5 buổi, bằng tối ưu liệt kê toàn bộ.",
        "events": [
         {
          "end": 12,
          "label": "A Triển lãm",
          "selected": false,
          "start": 8
         },
         {
          "end": 10,
          "label": "B Đọc sách",
          "selected": true,
          "start": 9
         },
         {
          "end": 11,
          "label": "C Kể chuyện",
          "selected": true,
          "start": 10
         },
         {
          "end": 12,
          "label": "D Cờ vua",
          "selected": true,
          "start": 11
         },
         {
          "end": 14,
          "label": "E Robot",
          "selected": true,
          "start": 12
         },
         {
          "end": 15,
          "label": "F Âm nhạc",
          "selected": false,
          "start": 13
         },
         {
          "end": 16,
          "label": "G Khoa học",
          "selected": true,
          "start": 14
         }
        ],
        "hi": [
         1,
         2,
         3,
         4,
         6
        ],
        "items": [
         "B 9–10",
         "C 10–11",
         "D 11–12",
         "E 12–14",
         "G 14–16"
        ],
        "label": "Hình Z — Lịch tối ưu 5 buổi",
        "max": 16,
        "min": 8,
        "type": "timeline"
       }
      ],
      "input": "buoi = [(A, 8, 12), (B, 9, 10), (C, 10, 11), (D, 11, 12), (E, 12, 14), (F, 13, 15), (G, 14, 16)] (mã, giờ bắt đầu, giờ kết thúc)",
      "output": "Kết thúc sớm nhất: B, C, D, E, G — 5 buổi\nBắt đầu sớm nhất: A, E, G — 3 buổi\nBrute force xét 128 tập con, tối ưu 5 buổi",
      "problem": "Một phòng dùng chung, 7 buổi đăng kí: A Triển lãm 8–12, B Đọc sách 9–10, C Kể chuyện 10–11, D Cờ vua 11–12, E Robot 12–14, F Âm nhạc 13–15, G Khoa học 14–16. Hai buổi được coi là không trùng nếu buổi sau bắt đầu đúng lúc buổi trước kết thúc. Xếp nhiều buổi nhất có thể. So sánh tham lam kết thúc sớm nhất với tham lam bắt đầu sớm nhất và đáp án tối ưu liệt kê toàn bộ.",
      "proof": "Vì sao kết thúc sớm nhất luôn tối ưu — lập luận trao đổi: gọi buổi đầu tiên thuật toán chọn là B (kết thúc 10 giờ, sớm nhất trong mọi buổi). Bất kì lịch tối ưu nào cũng có buổi đầu tiên kết thúc không sớm hơn 10 giờ, nên thay buổi đầu tiên đó bằng B không làm trùng các buổi còn lại và số buổi giữ nguyên. Lặp lại lập luận cho phần thời gian còn lại sau B, ta biến dần lịch tối ưu thành lịch của thuật toán mà không giảm số buổi. Kiểm chứng bằng liệt kê: 7 buổi có 128 tập con, tập không trùng lớn nhất có 5 buổi, đúng bằng kết quả thuật toán. Trong khi đó bắt đầu sớm nhất chọn A rồi chỉ còn E, G — 3 buổi; dài nhất trước cũng chọn A đầu tiên và được 3 buổi.",
      "pseudo": "Sắp xếp các buổi theo giờ kết thúc tăng dần\nlich ← rỗng; phong_trong_tu ← 0\nLặp qua từng buổi theo thứ tự đã sắp:\n  nếu giờ bắt đầu của buổi ≥ phong_trong_tu:\n    thêm buổi vào lich; phong_trong_tu ← giờ kết thúc của buổi\nKết quả: lich có nhiều buổi nhất có thể",
      "python": "buoi = [(\"A\", 8, 12), (\"B\", 9, 10), (\"C\", 10, 11), (\"D\", 11, 12),\n        (\"E\", 12, 14), (\"F\", 13, 15), (\"G\", 14, 16)]\n# Tham lam ket thuc som nhat\nlich = []\nphong_trong = 0\nfor ma, bat_dau, ket_thuc in sorted(buoi, key=lambda b: b[2]):\n    if bat_dau >= phong_trong:\n        lich.append(ma)\n        phong_trong = ket_thuc\n# Tham lam bat dau som nhat de so sanh\nlich_som = []\nphong_trong = 0\nfor ma, bat_dau, ket_thuc in sorted(buoi, key=lambda b: b[1]):\n    if bat_dau >= phong_trong:\n        lich_som.append(ma)\n        phong_trong = ket_thuc\n# Liet ke toan bo 128 tap con de kiem chung toi uu\ntot_nhat = 0\nfor mat_na in range(128):\n    chon = [buoi[i] for i in range(7) if mat_na & (1 << i)]\n    hop_le = True\n    for i in range(len(chon)):\n        for j in range(i + 1, len(chon)):\n            if chon[i][1] < chon[j][2] and chon[j][1] < chon[i][2]:\n                hop_le = False\n    if hop_le and len(chon) > tot_nhat:\n        tot_nhat = len(chon)\nprint(f\"Kết thúc sớm nhất: {', '.join(lich)} — {len(lich)} buổi\")\nprint(f\"Bắt đầu sớm nhất: {', '.join(lich_som)} — {len(lich_som)} buổi\")\nprint(f\"Brute force xét 128 tập con, tối ưu {tot_nhat} buổi\")",
      "scratch": "Tạo ba danh sách song song «ma», «bat_dau», «ket_thuc» đã sắp xếp sẵn theo giờ kết thúc: B, C, D, A, E, F, G với giờ bắt đầu 9, 10, 11, 8, 12, 13, 14 và giờ kết thúc 10, 11, 12, 12, 14, 15, 16. Đặt [phong_trong] thành 0 và [so_buoi] thành 0. Lặp i từ 1 tới 7: nếu mục i của bat_dau ≥ phong_trong thì tăng so_buoi thêm 1, đặt phong_trong thành mục i của ket_thuc và thêm mục i của ma vào danh sách «lich». Cuối cùng nói so_buoi (5) và lich (B, C, D, E, G).",
      "table": {
       "head": [
        "Buổi xét (theo giờ kết thúc)",
        "Giờ",
        "Quyết định",
        "Phòng trống từ"
       ],
       "rows": [
        [
         "B Đọc sách",
         "9–10",
         "Chọn",
         "10 giờ"
        ],
        [
         "C Kể chuyện",
         "10–11",
         "Chọn",
         "11 giờ"
        ],
        [
         "D Cờ vua",
         "11–12",
         "Chọn",
         "12 giờ"
        ],
        [
         "A Triển lãm",
         "8–12",
         "Bỏ (bắt đầu trước 12 giờ)",
         "12 giờ"
        ],
        [
         "E Robot",
         "12–14",
         "Chọn",
         "14 giờ"
        ],
        [
         "F Âm nhạc",
         "13–15",
         "Bỏ (bắt đầu trước 14 giờ)",
         "14 giờ"
        ],
        [
         "G Khoa học",
         "14–16",
         "Chọn",
         "16 giờ"
        ]
       ]
      },
      "variant": "Thêm buổi H Tổng kết 16–17: thuật toán chọn thêm H, lịch tối ưu thành 6 buổi B, C, D, E, G, H. Nếu buổi A rút ngắn thành 8–9, lịch tối ưu là A, B, C, D, E, G — 6 buổi, và lần này bắt đầu sớm nhất cũng đạt tối ưu. Nhưng chỉ cần một dữ liệu như bài mẫu là đủ thấy bắt đầu sớm nhất không đáng tin, còn kết thúc sớm nhất đúng với mọi dữ liệu nhờ lập luận trao đổi."
     },
     "scenario": "Một phòng sinh hoạt chung, bảy câu lạc bộ đăng kí giờ trong cùng một buổi sáng: triển lãm 8–12 giờ chiếm phòng rất lâu, trong khi đọc sách 9–10, kể chuyện 10–11, cờ vua 11–12 nối tiếp nhau gọn gàng. Ban tổ chức muốn xếp được nhiều buổi nhất mà không buổi nào trùng giờ. Ưu tiên buổi bắt đầu sớm nhất, buổi dài nhất, hay buổi kết thúc sớm nhất?",
     "slug": "xep-lich-khong-trung",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Xếp lịch không trùng là bài tham lam kinh điển của bảng A: sắp xếp theo một tiêu chí rồi duyệt một lượt, kèm yêu cầu giải thích vì sao tiêu chí đó đúng."
      },
      {
       "bang": "M1",
       "why": "Lập luận trao đổi — thay buổi đầu tiên của lịch tối ưu bằng buổi kết thúc sớm nhất mà không giảm số buổi — là kĩ thuật chứng minh tối ưu quan trọng trong toán tổ hợp."
      },
      {
       "bang": "D1",
       "why": "Xếp lượt chơi, lịch sự kiện trong trò chơi Scratch cũng cần tránh trùng thời gian; tiêu chí kết thúc sớm nhất giúp xếp được nhiều sự kiện nhất."
      }
     ],
     "title": "Xếp lịch không trùng"
    },
    {
     "code": "6.5",
     "exercises": [
      {
       "hint": "dp[0]=0, dp[1]=3, dp[2]=4+min(3,0)=4. Tiếp tục tới dp[4]; đáp án rẻ nhất là 8.",
       "level": "Dễ",
       "task": "Cầu thang 4 bậc chi phí c = [3, 4, 5, 4], mỗi bước leo 1 hoặc 2 bậc. Điền bảng dp[0..4] bằng tay và cho biết chi phí rẻ nhất cùng đường leo đạt được nó."
      },
      {
       "hint": "Tham lam nhảy thẳng lên bậc 2 tốn 2 vì rẻ hơn bậc 1 tốn 4. DP cho đáp án 11 và lần này tham lam cũng đạt 11 — tham lam không phải lúc nào cũng sai.",
       "level": "Trung bình",
       "task": "Với c = [4, 2, 5, 3, 6] (5 bậc), tính đường leo tham lam chọn bậc rẻ hơn trước mắt và đường tối ưu bằng DP. Hai cách có trùng nhau không?"
      },
      {
       "hint": "Đường tới bậc n đến từ bậc n−1 hoặc n−2, nên số đường cộng lại như Fibonacci: bậc 8 có 34 đường, bậc 20 có 10 946 đường.",
       "level": "Nâng cao",
       "task": "Số đường leo hợp lệ tới bậc n (bước 1 hoặc 2) thỏa mãn truy hồi nào? Tính số đường tới bậc 8, 10, 20 và giải thích vì sao liệt kê toàn bộ không dùng được khi n = 50, trong khi DP vẫn dễ dàng."
      },
      {
       "hint": "Phiên bản 3 bước chỉ sửa min thành ba số dp[i−1], dp[i−2], dp[i−3] (bỏ qua chỉ số âm); đáp án bài mẫu giảm từ 15 xuống 13.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python giải bài leo cầu thang cho chi phí bất kì, in bảng dp, đường tối ưu và so sánh với tham lam. Mở rộng: cho phép leo 1, 2 hoặc 3 bậc. Chạy thử cả hai phiên bản trên dữ liệu bài mẫu và giải thích chỗ sửa trong công thức truy hồi."
      }
     ],
     "goal": "Hiểu quy hoạch động: chia bài toán thành các bài con nhỏ hơn chồng lên nhau, tính đáp án bài con một lần, lưu vào bảng và tái dùng. Nắm công thức truy hồi dp[i] = chi phí bậc i + min(dp[i−1], dp[i−2]), cách truy vết đường đi tối ưu, và vì sao DP cho đáp án tối ưu thật với chi phí tuyến tính.",
     "grades": [
      5
     ],
     "links": [
      "6.2",
      "6.3",
      "4.6",
      "6.6"
     ],
     "misconception": {
      "right": "Liệt kê phải xét 34 đường leo hợp lệ tới bậc 8 và số đường tăng gấp đôi theo cấp số nhân khi cầu thang dài ra. Quy hoạch động chỉ tính 9 ô dp[0..8], mỗi ô dùng lại hai ô trước đã tính, nên tổng công việc tăng tuyến tính mà đáp án vẫn tối ưu thật.",
      "wrong": "Quy hoạch động chỉ là thử mọi đường đi rồi chọn đường rẻ nhất, giống liệt kê toàn bộ."
     },
     "model": "dynamicProgramming",
     "predict": {
      "answer": 1,
      "explain": "Ghé bậc 1 rồi lên bậc 2 tốn 2 + 3 = 5, trong khi nhảy thẳng từ mặt đất lên bậc 2 chỉ tốn 3. Bậc rẻ trước mắt làm tăng số lần đặt chân. Đường tối ưu 0 → 2 → 4 → 6 → 8 bỏ qua mọi bậc lẻ.",
      "options": [
       "Có, vì bậc 1 rẻ nhất nên chắc chắn nên ghé",
       "Không, nhảy thẳng lên bậc 2 rẻ hơn về tổng thể",
       "Không biết được nếu chưa thử hết mọi đường"
      ],
      "q": "Bậc 1 tốn 2, rẻ hơn bậc 2 tốn 3. Đường leo tối ưu tới bậc 8 có đặt chân lên bậc 1 không?"
     },
     "sample": {
      "formula": "dp[0] = 0, dp[1] = c[1] = 2; với i ≥ 2: dp[i] = c[i] + min(dp[i−1], dp[i−2]). Đáp án là dp[8] = 15. Bảng có 9 ô, mỗi ô một phép so sánh và một phép cộng: chi phí O(n) thời gian, O(n) bộ nhớ cho bảng.",
      "frames": [
       {
        "caption": "Tám bậc với chi phí đặt chân 2, 3, 4, 3, 5, 4, 6, 5. Mỗi bước leo 1 hoặc 2 bậc, bỏ qua bậc nào thì không tốn chi phí của bậc đó.",
        "hi": [
         0
        ],
        "items": [
         2,
         3,
         4,
         3,
         5,
         4,
         6,
         5
        ],
        "label": "Hình A — Chi phí từng bậc",
        "labels": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8
        ],
        "type": "bars"
       },
       {
        "caption": "dp[2] = 3 + min(dp[1], dp[0]) = 3 + 0 = 3: nhảy thẳng rẻ hơn ghé bậc 1. dp[4] = 3 + min(dp[3], dp[2]) = 3 + 3 = 6.",
        "head": [
         "Bậc i",
         "dp[i]"
        ],
        "hi": [
         2,
         4
        ],
        "items": [
         "dp[0]=0",
         "dp[1]=2",
         "dp[2]=3",
         "dp[3]=6",
         "dp[4]=6"
        ],
        "label": "Hình B — Điền bảng dp tới bậc 4",
        "rows": [
         [
          0,
          0
         ],
         [
          1,
          2
         ],
         [
          2,
          3
         ],
         [
          3,
          6
         ],
         [
          4,
          6
         ]
        ],
        "type": "table"
       },
       {
        "caption": "dp[8] = 5 + min(dp[7], dp[6]) = 5 + min(16, 10) = 15. Mỗi ô chỉ cần hai ô ngay trước đã tính xong.",
        "head": [
         "Bậc i",
         "dp[i]"
        ],
        "hi": [
         3
        ],
        "items": [
         "dp[5]=11",
         "dp[6]=10",
         "dp[7]=16",
         "dp[8]=15"
        ],
        "label": "Hình C — Điền nốt tới bậc 8",
        "rows": [
         [
          5,
          11
         ],
         [
          6,
          10
         ],
         [
          7,
          16
         ],
         [
          8,
          15
         ]
        ],
        "type": "table"
       },
       {
        "activeEdges": [
         [
          "0",
          "2"
         ],
         [
          "2",
          "4"
         ],
         [
          "4",
          "6"
         ],
         [
          "6",
          "8"
         ]
        ],
        "caption": "Đi ngược từ bậc 8 theo lựa chọn đã ghi: 8 ← 6 ← 4 ← 2 ← 0. Tham lam tốn 17, DP tiết kiệm 2 năng lượng.",
        "edges": [
         [
          "0",
          "2",
          "+3"
         ],
         [
          "2",
          "4",
          "+3"
         ],
         [
          "4",
          "6",
          "+4"
         ],
         [
          "6",
          "8",
          "+5"
         ]
        ],
        "hi": [
         4
        ],
        "items": [
         "0",
         "→ 2",
         "→ 4",
         "→ 6",
         "→ 8",
         "Chi phí 3+3+4+5 = 15"
        ],
        "label": "Hình Z — Truy vết đường tối ưu",
        "nodes": [
         {
          "id": "0",
          "label": "Bậc 0",
          "x": 90,
          "y": 80
         },
         {
          "id": "2",
          "label": "Bậc 2",
          "x": 200,
          "y": 80
         },
         {
          "id": "4",
          "label": "Bậc 4",
          "x": 310,
          "y": 80
         },
         {
          "id": "6",
          "label": "Bậc 6",
          "x": 420,
          "y": 80
         },
         {
          "id": "8",
          "label": "Bậc 8",
          "x": 530,
          "y": 80
         }
        ],
        "type": "flow",
        "viewBox": "0 0 620 170"
       }
      ],
      "input": "c = [2, 3, 4, 3, 5, 4, 6, 5] (chi phí đặt chân lên bậc 1..8); mỗi bước leo 1 hoặc 2 bậc",
      "output": "Tham lam: 0 → 1 → 2 → 4 → 6 → 8, chi phí 17\nQuy hoạch động: 0 → 2 → 4 → 6 → 8, chi phí 15\nBảng dp: [0, 2, 3, 6, 6, 11, 10, 16, 15]\nBrute force kiểm chứng: 34 đường hợp lệ, chi phí nhỏ nhất 15",
      "problem": "Leo từ mặt đất (bậc 0) tới bậc 8, mỗi bước leo 1 hoặc 2 bậc. Đặt chân lên bậc i tốn năng lượng c[i] với c = [2, 3, 4, 3, 5, 4, 6, 5] cho các bậc 1 tới 8. Tìm tổng năng lượng nhỏ nhất và đường leo đạt được nó. So sánh với leo tham lam chọn bậc rẻ hơn ngay trước mắt, và kiểm chứng bằng liệt kê toàn bộ đường leo.",
      "proof": "Tính tối ưu con: đường leo rẻ nhất tới bậc i phải tới từ bậc i−1 hoặc i−2, và đoạn đường tới bậc trước đó cũng phải là rẻ nhất có thể — nếu có đoạn rẻ hơn, thay vào sẽ được đường tới i rẻ hơn, mâu thuẫn. Vậy dp[i] = c[i] + min(dp[i−1], dp[i−2]) là đúng, và điền bảng từ bậc thấp tới cao cho dp[8] = 15 là tối ưu thật. Kiểm chứng độc lập bằng liệt kê: có đúng 34 đường leo hợp lệ (số đường thỏa mãn cùng truy hồi Fibonacci), đường rẻ nhất tốn 15, khớp DP. Tham lam chọn bậc rẻ hơn trước mắt đi 0 → 1 → 2 → 4 → 6 → 8 tốn 2+3+3+4+5 = 17, thua 2 vì ghé bậc 1 rẻ mà thừa.",
      "pseudo": "dp[0] ← 0; dp[1] ← c[1]\nLặp i từ 2 tới n:\n  nếu dp[i−1] ≤ dp[i−2] thì dp[i] ← c[i] + dp[i−1], ghi nhớ đến từ i−1\n  nếu không dp[i] ← c[i] + dp[i−2], ghi nhớ đến từ i−2\nTruy vết ngược từ bậc n về 0 theo ghi nhớ để lấy đường leo",
      "python": "c = [2, 3, 4, 3, 5, 4, 6, 5]\nn = len(c)\n# Leo tham lam: chon bac re hon ngay truoc mat\nvi_tri = 0\nduong_tham = [0]\nchi_phi_tham = 0\nwhile vi_tri < n:\n    lua_chon = [vi_tri + 1]\n    if vi_tri + 2 <= n:\n        lua_chon.append(vi_tri + 2)\n    buoc = min(lua_chon, key=lambda b: c[b - 1])\n    chi_phi_tham += c[buoc - 1]\n    duong_tham.append(buoc)\n    vi_tri = buoc\n# Quy hoach dong\ndp = [0] * (n + 1)\ndp[1] = c[0]\nden_tu = [None] * (n + 1)\nden_tu[1] = 0\nfor i in range(2, n + 1):\n    if dp[i - 1] <= dp[i - 2]:\n        dp[i] = c[i - 1] + dp[i - 1]\n        den_tu[i] = i - 1\n    else:\n        dp[i] = c[i - 1] + dp[i - 2]\n        den_tu[i] = i - 2\nduong = []\ni = n\nwhile i is not None:\n    duong.append(i)\n    i = den_tu[i]\nduong.reverse()\n# Liet ke toan bo de kiem chung\nso_duong = 0\nre_nhat = 999\nfor mat_na in range(1 << n):\n    duong_thu = [0] + [i + 1 for i in range(n) if mat_na & (1 << i)]\n    if duong_thu[-1] != n:\n        continue\n    if all(duong_thu[k + 1] - duong_thu[k] in (1, 2) for k in range(len(duong_thu) - 1)):\n        so_duong += 1\n        re_nhat = min(re_nhat, sum(c[b - 1] for b in duong_thu[1:]))\nprint(f\"Tham lam: {' → '.join(map(str, duong_tham))}, chi phí {chi_phi_tham}\")\nprint(f\"Quy hoạch động: {' → '.join(map(str, duong))}, chi phí {dp[n]}\")\nprint(f\"Bảng dp: {dp}\")\nprint(f\"Brute force kiểm chứng: {so_duong} đường hợp lệ, chi phí nhỏ nhất {re_nhat}\")",
      "scratch": "Tạo danh sách «c» chứa 2, 3, 4, 3, 5, 4, 6, 5 và danh sách «dp» có 9 mục (mục 1 ứng với bậc 0 vì Scratch đếm từ 1). Đặt mục 1 của dp thành 0, mục 2 thành mục 1 của c. Lặp i từ 2 tới 8: so sánh mục i của dp (ứng với dp[i−1]) và mục i−1 của dp (ứng với dp[i−2]), lấy số nhỏ hơn cộng với mục i của c, ghi vào mục i+1 của dp. Cuối cùng nói mục 9 của dp (15). Lệch chỉ số +1 giữa bậc và vị trí trong danh sách là chỗ phải cẩn thận nhất.",
      "table": {
       "head": [
        "Bậc i",
        "c[i]",
        "dp[i] = c[i] + min(dp[i−1], dp[i−2])",
        "Đến từ"
       ],
       "rows": [
        [
         "0",
         "—",
         "0",
         "Mặt đất"
        ],
        [
         "1",
         "2",
         "2",
         "0"
        ],
        [
         "2",
         "3",
         "3 + min(2, 0) = 3",
         "0 (nhảy thẳng)"
        ],
        [
         "3",
         "4",
         "4 + min(3, 2) = 6",
         "1"
        ],
        [
         "4",
         "3",
         "3 + min(6, 3) = 6",
         "2"
        ],
        [
         "5",
         "5",
         "5 + min(6, 6) = 11",
         "3 hoặc 4"
        ],
        [
         "6",
         "4",
         "4 + min(11, 6) = 10",
         "4"
        ],
        [
         "7",
         "6",
         "6 + min(10, 11) = 16",
         "5"
        ],
        [
         "8",
         "5",
         "5 + min(16, 10) = 15",
         "6"
        ]
       ]
      },
      "variant": "Cho phép leo cả 3 bậc một bước: công thức thành dp[i] = c[i] + min(dp[i−1], dp[i−2], dp[i−3]), đáp án giảm xuống 13 với đường 0 → 3 → 6 → 8 (4 + 4 + 5). Kéo dài cầu thang lên 30 bậc: số đường liệt kê là hơn 1,3 triệu, còn bảng DP chỉ có 31 ô. Đó là sức mạnh của quy hoạch động: bài con chồng nhau được tính một lần rồi tái dùng, thay vì tính lại trong từng đường đi."
     },
     "scenario": "Cầu thang 8 bậc, mỗi bậc đặt chân lên tốn một lượng năng lượng ghi sẵn: bậc 1 tốn 2, bậc 2 tốn 3, bậc 3 tốn 4, bậc 4 tốn 3, bậc 5 tốn 5, bậc 6 tốn 4, bậc 7 tốn 6, bậc 8 tốn 5. Mỗi bước leo 1 hoặc 2 bậc. Leo tham lam cứ chọn bậc rẻ hơn ngay trước mắt tốn 17 năng lượng; cách leo tối ưu chỉ tốn 15. Làm sao máy tính tìm được cách leo rẻ nhất mà không thử hết mọi đường?",
     "slug": "quy-hoach-dong",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Quy hoạch động một chiều với truy hồi dp[i] từ dp[i−1], dp[i−2] là dạng bài nền tảng của bảng A, cùng họ với đổi tiền và ba lô ở các nút trước."
      },
      {
       "bang": "M1",
       "why": "Tính tối ưu con và truy hồi Fibonacci của số đường đi nối quy hoạch động với dãy số và chứng minh quy nạp trong toán."
      }
     ],
     "title": "Quy hoạch động"
    },
    {
     "code": "6.6",
     "exercises": [
      {
       "hint": "Hỏi q lần: không bảng 98q bước, bảng đầy đủ 99 + q bước. Giải bất phương trình 99 + q < 98q.",
       "level": "Dễ",
       "task": "Tính tổng chi phí ba chiến lược trong bài mẫu khi chỉ hỏi 1 lần và khi hỏi 2 lần. Từ lần hỏi thứ mấy bảng đầy đủ bắt đầu thắng cách không bảng?"
      },
      {
       "hint": "Dựng bảng tốn 999 phép cộng; không bảng mỗi lần 998 phép cộng; bảng đầy đủ 1 001 ô; bảng mốc 101 ô, mỗi lần hỏi tối đa 10 bước.",
       "level": "Trung bình",
       "task": "Bảng dựng tới n_max = 1000, câu hỏi là tổng 1 + ... + 999, hỏi 10 lần. Tính chi phí và bộ nhớ của ba chiến lược (bảng mốc vẫn mỗi 10). Chiến lược nào thắng, và bộ nhớ phải trả là bao nhiêu?"
      },
      {
       "hint": "Mốc cách nhau d cần khoảng 100/d + 1 ô và mỗi lần hỏi tối đa d bước. Thử d = 5: 21 ô, tối đa 5 bước mỗi lần hỏi.",
       "level": "Nâng cao",
       "task": "Bộ nhớ chỉ chứa được 25 ô. Với n_max = 100, nên lưu mốc cách nhau bao nhiêu để vừa bộ nhớ mà mỗi lần hỏi vẫn nhanh? Tính số ô và số bước tối đa mỗi lần hỏi cho khoảng cách mốc em chọn, so với mốc mỗi 10."
      },
      {
       "hint": "Tổng chi phí = dựng + q × mỗi lần hỏi. Điểm hòa vốn là q nhỏ nhất làm chi phí bảng nhỏ hơn chi phí tính lại.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nhận n_max, n_hoi, số lần hỏi và khoảng cách mốc, in chi phí cùng bộ nhớ của ba chiến lược và kết luận chiến lược thắng. Chạy thử với vài bộ số, trong đó có trường hợp hỏi đúng 1 lần, và giải thích điểm hòa vốn bằng công thức tổng chi phí."
      }
     ],
     "goal": "Hiểu đánh đổi thời gian – bộ nhớ: tốn thêm bộ nhớ lưu kết quả tính sẵn (bảng tiền tố, chỉ mục, bộ nhớ đệm, bảng DP) để trả lời nhanh hơn, và biết tính điểm hòa vốn theo số lần tra cứu. Biết cả phương án trung gian lưu mốc thưa để cân bằng hai phía.",
     "grades": [
      5
     ],
     "links": [
      "3.6",
      "3.3",
      "6.5",
      "4.6"
     ],
     "misconception": {
      "right": "Dựng bảng tốn 99 phép cộng và 101 ô nhớ trước khi trả lời được câu đầu tiên. Chỉ hỏi một lần, tính thẳng tốn 98 bước còn dựng bảng rồi tra tốn 100 bước — lưu sẵn thua. Bảng chỉ thắng khi được tra đủ nhiều lần để bù công dựng.",
      "wrong": "Cứ lưu sẵn thật nhiều kết quả thì chương trình luôn tốt hơn, vì tra cứu nhanh hơn tính lại."
     },
     "model": "timeMemoryTradeoff",
     "predict": {
      "answer": 1,
      "explain": "Tính thẳng: 98 phép cộng. Bảng đầy đủ: 99 phép cộng dựng bảng + 1 lần tra = 100 bước. Bảng mốc: 99 + 10 = 109 bước. Hỏi một lần thì đừng dựng bảng.",
      "options": [
       "Dựng bảng đầy đủ tới 100 rồi tra",
       "Tính thẳng 98 phép cộng",
       "Dựng bảng mốc mỗi 10 rồi cộng bù"
      ],
      "q": "Chỉ cần trả lời đúng một lần tổng 1 + ... + 99. Cách nào tốn ít bước nhất?"
     },
     "sample": {
      "formula": "Tổng chi phí = chi phí dựng + số lần hỏi × chi phí mỗi lần hỏi. Không bảng: 0 + 10×98 = 980. Bảng đầy đủ: 99 + 10×1 = 109, bộ nhớ 101 ô. Bảng mốc: 99 + 10×10 = 199, bộ nhớ 11 ô. Điểm hòa vốn của bảng đầy đủ: 99 + q < 98q khi q ≥ 2.",
      "frames": [
       {
        "caption": "Đáp án không đổi giữa các lần hỏi. Tính lại từ đầu là lặp lại đúng một công việc 10 lần.",
        "head": [
         "Câu hỏi",
         "Số lần hỏi"
        ],
        "hi": [
         0
        ],
        "items": [
         "1 + 2 + ... + 99 = ?",
         "Hỏi 10 lần"
        ],
        "label": "Hình A — Một câu hỏi, hỏi 10 lần",
        "rows": [
         [
          "1 + 2 + ... + 99 = ?",
          10
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Mỗi lần 98 phép cộng (cộng 2..99 vào 1), 10 lần là 980 bước, nhưng không tốn ô nhớ nào để lưu bảng.",
        "hi": [
         1
        ],
        "items": [
         98,
         980
        ],
        "label": "Hình B — Không bảng: tính lại mỗi lần",
        "labels": [
         "1 lần",
         "10 lần"
        ],
        "type": "bars"
       },
       {
        "caption": "S[k] = S[k−1] + k tính một lần cho mọi k. Sau đó mỗi câu hỏi chỉ là một lần tra ô S[99] = 4950.",
        "head": [
         "Bảng đầy đủ",
         "Chi phí/bộ nhớ"
        ],
        "hi": [
         2
        ],
        "items": [
         "Dựng bảng: 99 phép cộng",
         "Mỗi lần tra: 1 bước",
         "Tổng 10 lần: 109 bước",
         "Bộ nhớ: 101 ô"
        ],
        "label": "Hình C — Bảng đầy đủ S[0..100]",
        "rows": [
         [
          "Dựng bảng",
          "99 phép cộng"
         ],
         [
          "Mỗi lần tra",
          "1 bước"
         ],
         [
          "Tổng 10 lần",
          "109 bước"
         ],
         [
          "Bộ nhớ",
          "101 ô"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Chỉ 11 ô nhớ thay vì 101, đổi lại mỗi lần hỏi tốn tối đa 10 bước. Chậm hơn bảng đầy đủ, nhanh hơn hẳn tính lại, nhẹ bộ nhớ nhất trong hai cách lưu sẵn.",
        "head": [
         "Bảng mốc",
         "Chi phí/bộ nhớ"
        ],
        "hi": [
         0,
         3
        ],
        "items": [
         "Lưu 11 mốc S[0], S[10], ..., S[100]",
         "Tra S[90] = 4095",
         "Cộng bù 91..99: 9 phép cộng",
         "Tổng 10 lần: 199 bước"
        ],
        "label": "Hình Z — Bảng mốc mỗi 10: cân bằng",
        "rows": [
         [
          "Lưu mốc",
          "S[0], S[10], ..., S[100]"
         ],
         [
          "Tra S[90]",
          "4095"
         ],
         [
          "Cộng bù 91..99",
          "9 phép cộng"
         ],
         [
          "Tổng 10 lần",
          "199 bước"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "n_max = 100 (bảng dựng tới 100), cau_hoi = 1 + 2 + ... + 99, so_lan_hoi = 10",
      "output": "Đáp án 1 + 2 + ... + 99 = 4950\nKhông bảng: 980 bước, 0 ô nhớ thêm\nBảng đầy đủ: 109 bước, 101 ô nhớ\nMốc mỗi 10: 199 bước, 11 ô nhớ",
      "problem": "Cần trả lời 10 lần cùng một câu hỏi: tổng S = 1 + 2 + ... + 99. So sánh ba chiến lược, đếm mỗi phép cộng hoặc lần tra bảng là một bước: (1) không bảng, tính lại từ đầu mỗi lần; (2) bảng đầy đủ S[0..100] tính sẵn, mỗi lần tra một ô; (3) bảng mốc chỉ lưu S[0], S[10], ..., S[100], mỗi lần tra mốc gần nhất rồi cộng bù các số còn lại.",
      "proof": "Đáp án kiểm chứng bằng công thức Gauss: 1 + ... + 99 = 99×100/2 = 4 950, khớp ô S[99] trong bảng và khớp mốc S[90] + (91+...+99) = 4 095 + 855 = 4 950. Đếm bước: dựng bảng cần 99 phép cộng vì S[0]=0, S[1]=1 có sẵn, mỗi ô S[2..100] một phép cộng. Hỏi 1 lần: không bảng 98 bước thắng bảng đầy đủ 100 bước. Hỏi 2 lần: không bảng 196, bảng đầy đủ 101 — bảng bắt đầu thắng và càng hỏi nhiều càng thắng đậm (100 lần: 9 800 so với 199). Kết luận không phải 'lưu sẵn luôn tốt' mà là: lưu sẵn đáng giá khi số lần dùng lại đủ lớn để bù chi phí dựng và bộ nhớ bỏ ra.",
      "pseudo": "KHÔNG BẢNG: mỗi lần hỏi, cộng 2..99 vào 1 (98 phép cộng)\nBẢNG ĐẦY ĐỦ:\n  S[0] ← 0; S[1] ← 1\n  Lặp k từ 2 tới 100: S[k] ← S[k−1] + k\n  Mỗi lần hỏi: trả lời S[99] (1 lần tra)\nBẢNG MỐC: chỉ giữ S[0], S[10], ..., S[100]; mỗi lần hỏi tra mốc gần nhất rồi cộng bù",
      "python": "n_max = 100\nn_hoi = 99\nso_lan_hoi = 10\n# Dung bang day du S[0..100], dem so phep cong\nbang = [0, 1]\nbuoc_dung = 0\nfor k in range(2, n_max + 1):\n    bang.append(bang[-1] + k)\n    buoc_dung += 1\ndap_an = bang[n_hoi]\n# Khong bang: moi lan tinh lai tu dau\ntong = 1\nbuoc_moi_lan = 0\nfor i in range(2, n_hoi + 1):\n    tong += i\n    buoc_moi_lan += 1\n# Bang moc moi 10: tra moc gan nhat roi cong bu\nmoc = bang[0::10]\nbuoc_moc = 1  # mot lan tra moc S[90]\ntong_moc = moc[n_hoi // 10]\nfor i in range((n_hoi // 10) * 10 + 1, n_hoi + 1):\n    tong_moc += i\n    buoc_moc += 1\nprint(f\"Đáp án 1 + 2 + ... + {n_hoi} = {dap_an}\")\nprint(f\"Không bảng: {so_lan_hoi * buoc_moi_lan} bước, 0 ô nhớ thêm\")\nprint(f\"Bảng đầy đủ: {buoc_dung + so_lan_hoi * 1} bước, {len(bang)} ô nhớ\")\nprint(f\"Mốc mỗi 10: {buoc_dung + so_lan_hoi * buoc_moc} bước, {len(moc)} ô nhớ\")",
      "scratch": "Tạo danh sách «S» có 101 mục (mục 1 ứng với S[0] vì Scratch đếm từ 1). Đặt mục 1 thành 0, mục 2 thành 1. Lặp k từ 2 tới 100: thêm vào S giá trị (mục cuối của S) + k. Khi được hỏi tổng tới 99, nói mục 100 của S (ứng với S[99] = 4950) — chỉ một lần tra. Nếu muốn tiết kiệm bộ nhớ, tạo danh sách «moc» chỉ chứa các mục 1, 11, 21, ..., 101 của S (11 mốc), rồi cộng bù từ mốc gần nhất.",
      "table": {
       "head": [
        "Chiến lược",
        "Dựng bảng",
        "Mỗi lần hỏi",
        "Tổng 10 lần hỏi",
        "Bộ nhớ thêm"
       ],
       "rows": [
        [
         "Không bảng",
         "0 bước",
         "98 phép cộng",
         "980 bước",
         "0 ô"
        ],
        [
         "Bảng đầy đủ S[0..100]",
         "99 phép cộng",
         "1 lần tra",
         "109 bước",
         "101 ô"
        ],
        [
         "Bảng mốc mỗi 10",
         "99 phép cộng",
         "1 lần tra + 9 phép cộng",
         "199 bước",
         "11 ô"
        ],
        [
         "Hỏi 1 lần (so sánh)",
         "—",
         "Không bảng: 98",
         "Bảng đầy đủ: 100",
         "Bảng mốc: 109"
        ]
       ]
      },
      "variant": "Hỏi 100 lần: không bảng tốn 9 800 bước, bảng đầy đủ 199 bước, bảng mốc 1 099 bước — bảng đầy đủ thắng áp đảo. Nhưng nếu bộ nhớ chỉ chứa được 20 ô, bảng đầy đủ 101 ô không dùng được, bảng mốc 11 ô là lựa chọn đúng dù chậm hơn. Cùng một đánh đổi xuất hiện khắp nơi: chỉ mục sách (nút 3.6), bảng băm (3.3), ghi nhớ kết quả đệ quy (4.6) và bảng DP (6.5) đều bỏ bộ nhớ ra để mua thời gian."
     },
     "scenario": "Cô giáo hỏi đi hỏi lại một câu: tổng 1 + 2 + ... + 99 bằng bao nhiêu? Tính từ đầu mỗi lần tốn 98 phép cộng. Nếu tính sẵn một bảng tổng cho mọi n tới 100 rồi tra, mỗi lần hỏi chỉ tốn một lần tra bảng — nhưng phải tốn công dựng bảng và chỗ chứa 101 con số. Hỏi một lần thì cách nào thắng? Hỏi mười lần, một trăm lần thì sao?",
     "slug": "danh-doi-thoi-gian-bo-nho",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng tổng tiền tố là kĩ thuật nền của bảng A: tính sẵn một lần để trả lời nhiều truy vấn tổng đoạn trong O(1), và phải biết khi nào công dựng bảng không đáng."
      },
      {
       "bang": "M1",
       "why": "Điểm hòa vốn 99 + q < 98q là bài toán bất phương trình một ẩn gắn với quyết định thuật toán thật: toán và tin học gặp nhau ở cùng một công thức."
      }
     ],
     "title": "Đánh đổi thời gian – bộ nhớ"
    },
    {
     "code": "6.7",
     "exercises": [
      {
       "hint": "Cho vào thùng hiện tại tới khi chồng tiếp theo làm vượt 15: [4, 5, 6], [7, 3], [8, 5].",
       "level": "Dễ",
       "task": "Với sức chứa 15 kg, xếp tham lam 7 chồng sách 4, 5, 6, 7, 3, 8, 5 kg vào các thùng. Mỗi thùng chứa những chồng nào, nặng bao nhiêu?"
      },
      {
       "hint": "13 kg xếp vừa 4 thùng ([4, 5], [6, 7], [3, 8], [5]); 12 kg cần tới 5 thùng nên đáp án là 13 kg.",
       "level": "Trung bình",
       "task": "Vẫn 7 chồng sách đó nhưng có 4 thùng. Tìm sức chứa nhỏ nhất bằng cách thử giảm dần từ 15 kg và chứng minh sức chứa nhỏ hơn đáp án một đơn vị thì không xếp vừa."
      },
      {
       "hint": "Tổng 34 kg, chặn dưới max(9, 17) = 17. Thử 17: [9, 4] rồi [7, 5] rồi [6, 3] cần 3 chuyến; đáp án 20 kg với [9, 4, 7] và [5, 6, 3].",
       "level": "Nâng cao",
       "task": "Một xe chở 6 kiện hàng nặng 9, 4, 7, 5, 6, 3 kg theo thứ tự, được chạy tối đa 2 chuyến. Chặt nhị phân tìm sức chứa nhỏ nhất của xe, ghi lại miền xét và kết quả mỗi lần thử."
      },
      {
       "hint": "Mỗi lần thử loại bỏ một nửa miền [max, tổng] nên số lần thử khoảng log2(tong) lần, mỗi lần thử quét danh sách một lượt.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nhận danh sách khối lượng và số thùng tối đa, in sức chứa nhỏ nhất cùng cách xếp. Giải thích vì sao chương trình vẫn đúng khi danh sách có 1 000 chồng sách, và đếm số lần thử tối đa theo tổng khối lượng."
      }
     ],
     "goal": "Nhận ra bài toán tối ưu có tính đơn điệu: nếu một sức chứa làm được thì mọi sức chứa lớn hơn cũng làm được. Khi đó chặt nhị phân trên miền đáp án, mỗi lần thử một sức chứa bằng cách xếp tham lam, để tìm sức chứa nhỏ nhất còn làm được.",
     "grades": [
      5
     ],
     "links": [
      "3.2",
      "6.1",
      "6.5"
     ],
     "misconception": {
      "right": "Chặt nhị phân dùng được cho mọi bài toán có tính đơn điệu dạng «sai, sai, …, sai, đúng, đúng, …, đúng». Ở đây ta không tìm trong dãy sách mà tìm trên miền sức chứa: sức chứa từ 8 tới 14 kg đều «sai» (cần hơn 3 thùng), từ 15 kg trở lên đều «đúng». Việc cần làm là viết phép thử «sức chứa X có xếp vừa 3 thùng không?» rồi chặt nhị phân tìm điểm chuyển sai → đúng.",
      "wrong": "Chặt nhị phân chỉ dùng để tìm một số trong dãy đã sắp xếp."
     },
     "model": "binaryAnswer",
     "predict": {
      "answer": 1,
      "explain": "Tính đơn điệu: sức chứa càng nhỏ, số thùng cần càng nhiều hoặc bằng. 14 kg đã cần 4 thùng thì 13 kg cần ít nhất 4 thùng, không thể vừa 3 thùng. Nhờ vậy mỗi lần thử loại bỏ được cả một nửa miền đáp án.",
      "options": [
       "Có thể, cứ thử mới biết",
       "Chắc chắn không: thùng nhỏ hơn không chứa được nhiều hơn",
       "Chắc chắn xếp vừa đúng 3 thùng"
      ],
      "q": "Thử sức chứa 14 kg thì cần tới 4 thùng, nhiều hơn 3 thùng cho phép. Sức chứa 13 kg (nhỏ hơn) có thể xếp vừa 3 thùng không?"
     },
     "sample": {
      "formula": "Tính đơn điệu: sức chứa X xếp vừa 3 thùng thì mọi sức chứa lớn hơn X cũng xếp vừa. Chặt nhị phân trên [8, 38]: thử 23 (đạt), 15 (đạt), 11 (không), 13 (không), 14 (không) — 5 lần thử, đáp án 15 kg. Chặn dưới: max(8, ⌈38 : 3⌉) = max(8, 13) = 13 kg.",
      "frames": [
       {
        "caption": "Tổng khối lượng 4 + 5 + 6 + 7 + 3 + 8 + 5 = 38 kg. Sức chứa ít nhất phải bằng chồng nặng nhất (8 kg) và ít nhất bằng trung bình 38 : 3 ≈ 12,7 kg, tức từ 13 kg trở lên mới có hy vọng. Miền tìm kiếm ban đầu: từ 8 tới 38 kg.",
        "hi": [
         5
        ],
        "items": [
         4,
         5,
         6,
         7,
         3,
         8,
         5
        ],
        "label": "Hình A — Bảy chồng sách, tổng 38 kg, ba thùng",
        "labels": [
         1,
         2,
         3,
         4,
         5,
         6,
         7
        ],
        "type": "bars"
       },
       {
        "bins": [
         {
          "items": [
           4,
           5,
           6,
           7
          ],
          "label": "Thùng 1 · sức chứa thử 23",
          "total": "22 kg"
         },
         {
          "items": [
           3,
           8,
           5
          ],
          "label": "Thùng 2",
          "total": "16 kg"
         }
        ],
        "caption": "Giữa của [8, 38] là 23. Xếp tham lam chỉ cần 2 thùng nên 23 kg đạt; đáp án nằm ở nửa dưới: miền còn [8, 23].",
        "hi": [
         0,
         1
        ],
        "items": [
         "Thử 23 kg",
         "[4, 5, 6, 7] = 22 kg",
         "[3, 8, 5] = 16 kg",
         "2 thùng ≤ 3: đạt"
        ],
        "label": "Hình B — Thử giữa miền: 23 kg xếp vừa 2 thùng",
        "note": "2 thùng ≤ 3: đạt, thử sức chứa nhỏ hơn",
        "type": "bins"
       },
       {
        "caption": "Giữa của [8, 23] là 15: xếp vừa đúng 3 thùng ([4, 5, 6], [7, 3], [8, 5]) nên miền còn [8, 15]. Thử 11 kg cần 5 thùng, thử 13 kg cần 4 thùng, thử 14 kg cần 4 thùng: cả ba đều không đạt, miền thu hẹp dần tới [15, 15].",
        "head": [
         "Sức chứa thử",
         "Số thùng cần",
         "Kết luận"
        ],
        "hi": [
         0
        ],
        "items": [
         "15 kg: 3 thùng — đạt",
         "11 kg: 5 thùng — không đạt",
         "13 kg: 4 thùng — không đạt",
         "14 kg: 4 thùng — không đạt"
        ],
        "label": "Hình C — Thử 15 kg đạt, thử 11 và 13 kg đều thiếu thùng",
        "rows": [
         [
          "15 kg",
          3,
          "đạt"
         ],
         [
          "11 kg",
          5,
          "không đạt"
         ],
         [
          "13 kg",
          4,
          "không đạt"
         ],
         [
          "14 kg",
          4,
          "không đạt"
         ]
        ],
        "type": "table"
       },
       {
        "bins": [
         {
          "items": [
           4,
           5,
           6
          ],
          "label": "Thùng 1",
          "total": "15 kg"
         },
         {
          "items": [
           7,
           3
          ],
          "label": "Thùng 2",
          "total": "10 kg"
         },
         {
          "items": [
           8,
           5
          ],
          "label": "Thùng 3",
          "total": "13 kg"
         }
        ],
        "caption": "15 kg xếp vừa 3 thùng và 14 kg đã cần 4 thùng, nên 15 kg là sức chứa nhỏ nhất. Chỉ 5 lần thử thay vì thử lần lượt mọi sức chứa từ 8 tới 15.",
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         "[4, 5, 6] = 15 kg",
         "[7, 3] = 10 kg",
         "[8, 5] = 13 kg",
         "14 kg cần 4 thùng: không được"
        ],
        "label": "Hình Z — Sức chứa nhỏ nhất: 15 kg",
        "note": "14 kg cần 4 thùng nên 15 kg là nhỏ nhất",
        "type": "bins"
       }
      ],
      "input": "Khối lượng: 4 5 6 7 3 8 5 (kg); số thùng tối đa: 3",
      "output": "Sức chứa nhỏ nhất: 15 kg\nCách xếp: [4, 5, 6] = 15 kg · [7, 3] = 10 kg · [8, 5] = 13 kg\nSố lần thử sức chứa: 5",
      "problem": "Bảy chồng sách nặng lần lượt 4, 5, 6, 7, 3, 8, 5 kg phải xếp theo đúng thứ tự vào tối đa 3 thùng giống nhau, mỗi thùng chứa một đoạn liên tiếp và tổng khối lượng trong thùng không vượt quá sức chứa. Tìm sức chứa nhỏ nhất (kg, số nguyên) xếp được hết sách vào 3 thùng. Phép thử một sức chứa: xếp tham lam, cho sách vào thùng hiện tại tới khi chồng tiếp theo làm vượt sức chứa thì mở thùng mới.",
      "proof": "Phép thử tham lam dùng số thùng ít nhất cho một sức chứa cố định: thùng đầu tiên chứa đoạn dài nhất có thể, nên bất kỳ cách xếp nào khác cũng phải cắt thùng đầu tiên ở vị trí không muộn hơn, phần sách còn lại không ít hơn; lặp lại lập luận cho các thùng sau. Vì vậy nếu xếp tham lam cần hơn 3 thùng thì không cách xếp nào vừa 3 thùng. Tính đơn điệu bảo đảm miền sức chứa có dạng sai…sai đúng…đúng, chặt nhị phân tìm đúng điểm chuyển: 14 kg cần 4 thùng (không đạt) và 15 kg cần 3 thùng (đạt) nên 15 kg là nhỏ nhất.",
      "pseudo": "lo ← chồng nặng nhất (8);  hi ← tổng khối lượng (38)\nLẶP KHI lo < hi:\n    mid ← (lo + hi) // 2\n    thung ← 1;  dang_chua ← 0\n    VỚI MỖI chồng sách w:\n        NẾU dang_chua + w > mid THÌ thung ← thung + 1;  dang_chua ← w\n        CÒN LẠI dang_chua ← dang_chua + w\n    NẾU thung ≤ 3 THÌ hi ← mid      (mid đạt, tìm nhỏ hơn)\n    CÒN LẠI lo ← mid + 1             (mid không đạt, phải lớn hơn)\nĐáp án là lo",
      "python": "sach = [4, 5, 6, 7, 3, 8, 5]\nso_thung_toi_da = 3\nlo = max(sach)\nhi = sum(sach)\nso_lan_thu = 0\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    so_lan_thu += 1\n    thung = 1\n    dang_chua = 0\n    for w in sach:\n        if dang_chua + w > mid:\n            thung += 1\n            dang_chua = w\n        else:\n            dang_chua += w\n    if thung <= so_thung_toi_da:\n        hi = mid\n    else:\n        lo = mid + 1\n# Xep lai voi sức chứa dap an de in cach xep\ncac_thung = []\nthung_hien_tai = []\ndang_chua = 0\nfor w in sach:\n    if dang_chua + w > lo:\n        cac_thung.append(thung_hien_tai)\n        thung_hien_tai = [w]\n        dang_chua = w\n    else:\n        thung_hien_tai.append(w)\n        dang_chua += w\ncac_thung.append(thung_hien_tai)\nprint(f\"Sức chứa nhỏ nhất: {lo} kg\")\nprint(\"Cách xếp:\", \" · \".join(f\"{t} = {sum(t)} kg\" for t in cac_thung))\nprint(f\"Số lần thử sức chứa: {so_lan_thu}\")",
      "scratch": "Tạo danh sách [sach] gồm 4, 5, 6, 7, 3, 8, 5 và các biến [lo] = 8, [hi] = 38. Lặp lại cho tới khi [lo] = [hi]: đặt [mid] thành phần nguyên của ((lo) + (hi)) / 2; đặt [thung] = 1, [dang_chua] = 0; lặp qua từng mục của [sach]: nếu [dang_chua] + mục > [mid] thì tăng [thung] thêm 1 và đặt [dang_chua] thành mục, ngược lại cộng mục vào [dang_chua]. Sau vòng lặp, nếu [thung] ≤ 3 thì đặt [hi] thành [mid], ngược lại đặt [lo] thành [mid] + 1. Cuối cùng nói (kết hợp [Sức chứa nhỏ nhất: ] (lo)).",
      "table": {
       "head": [
        "Lần thử",
        "Miền đang xét",
        "Sức chứa thử",
        "Số thùng cần",
        "Kết luận"
       ],
       "rows": [
        [
         "1",
         "[8, 38]",
         "23 kg",
         "2",
         "Đạt → miền [8, 23]"
        ],
        [
         "2",
         "[8, 23]",
         "15 kg",
         "3",
         "Đạt → miền [8, 15]"
        ],
        [
         "3",
         "[8, 15]",
         "11 kg",
         "5",
         "Không đạt → miền [12, 15]"
        ],
        [
         "4",
         "[12, 15]",
         "13 kg",
         "4",
         "Không đạt → miền [14, 15]"
        ],
        [
         "5",
         "[14, 15]",
         "14 kg",
         "4",
         "Không đạt → miền [15, 15]"
        ],
        [
         "Kết quả",
         "—",
         "15 kg",
         "3",
         "Sức chứa nhỏ nhất"
        ]
       ]
      },
      "variant": "Nếu chỉ có 2 thùng, đáp án tăng lên 22 kg: [4, 5, 6, 7] = 22 kg và [3, 8, 5] = 16 kg, còn 21 kg cần 3 thùng. Nếu có 4 thùng, đáp án giảm xuống 13 kg: [4, 5], [6, 7], [3, 8], [5], còn 12 kg cần tới 5 thùng. Số thùng càng nhiều, sức chứa nhỏ nhất càng giảm — một tính đơn điệu nữa theo chiều ngược lại."
     },
     "scenario": "Thư viện chuyển 7 chồng sách sang phòng mới bằng đúng 3 thùng giống nhau. Sách đã xếp theo thứ tự và phải giữ nguyên thứ tự khi cho vào thùng: thùng nào cũng chứa một đoạn liên tiếp. Thùng càng to càng nặng và khó bê, nên cần tìm sức chứa nhỏ nhất mà vẫn xếp hết sách vào 3 thùng. Thử từng sức chứa từ nhỏ tới lớn thì lâu; chặt nhị phân thử ở giữa và loại bỏ nửa miền đáp án mỗi lần.",
     "slug": "chat-nhi-phan-tim-dap-an",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A rất hay gặp dạng «tìm giá trị nhỏ nhất còn thỏa mãn»: chia nhóm liên tiếp, chở hàng trong K chuyến, cắt dây thành K đoạn — lời giải chuẩn là chặt nhị phân đáp án cộng phép thử tham lam."
      },
      {
       "bang": "M1",
       "why": "Ước lượng chặn dưới bằng trung bình (tổng 38 kg chia 3 thùng) và lập luận đơn điệu rèn tư duy chứng minh đáp án tối ưu."
      },
      {
       "bang": "D1",
       "why": "Trò chơi Scratch xếp sách vào thùng: người chơi đoán sức chứa, chương trình xếp thử và báo cần mấy thùng, gợi ý đoán cao hơn hay thấp hơn như trò đoán số."
      }
     ],
     "title": "Chặt nhị phân tìm đáp án — sức chứa nhỏ nhất"
    },
    {
     "code": "6.8",
     "exercises": [
      {
       "hint": "dp = [1, 2, 2, 3]: 2, 3, 7 hoặc 2, 5, 7 dài 3.",
       "level": "Dễ",
       "task": "Tính bảng dp cho dãy [2, 5, 3, 7] và cho biết độ dài dãy con tăng dài nhất."
      },
      {
       "hint": "Đáp án 4, ví dụ 2, 3, 7, 18 hoặc 2, 5, 7, 101.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tìm độ dài dãy con tăng dài nhất của [10, 9, 2, 5, 3, 7, 101, 18]."
      },
      {
       "hint": "Độ dài 1, mọi dp đều bằng 1 vì không phần tử nào nối sau phần tử nhỏ hơn đứng trước được.",
       "level": "Nâng cao",
       "task": "Dãy giảm dần [9, 7, 5, 3, 1] có dãy con tăng dài nhất bằng bao nhiêu, bảng dp trông thế nào?"
      },
      {
       "hint": "Lưu cha[i] là vị trí j cho dp tốt nhất; từ vị trí dp lớn nhất đi ngược theo cha rồi đảo ngược dãy thu được.",
       "level": "Chuyên sâu",
       "task": "Thiết kế cách truy vết in ra một dãy con đạt độ dài tối đa, lưu thêm thông tin gì trong lúc điền dp?"
      }
     ],
     "goal": "Tìm dãy con tăng dài nhất không cần liên tiếp bằng quy hoạch động: mỗi phần tử nối dài dãy con tốt nhất kết thúc ở phần tử nhỏ hơn đứng trước.",
     "grades": [
      5
     ],
     "links": [
      "6.5",
      "3.2",
      "2.11"
     ],
     "misconception": {
      "right": "Dãy con không cần liên tiếp, chỉ giữ thứ tự: 1, 4, 5, 9 lấy từ các vị trí 1, 2, 4, 5 bỏ qua số ở giữa. Đoạn liên tiếp tăng dài nhất của dãy mẫu chỉ dài 3.",
      "wrong": "Dãy con tăng dài nhất là đoạn liên tiếp tăng dài nhất trong dãy."
     },
     "model": "lis",
     "predict": {
      "answer": 0,
      "explain": "Trước 5 có dãy con tăng dài 2 kết thúc ở 4 (1,4 hoặc 3,4) và 4 nhỏ hơn 5, nên dãy kết thúc tại 5 dài 2 + 1 = 3.",
      "options": [
       "3, nối sau dãy 1, 4 hoặc 3, 4",
       "2, chỉ nối sau một số",
       "5, gồm mọi số trước"
      ],
      "q": "Dãy [3, 1, 4, 1, 5, 9, 2, 6], độ dài dãy con tăng dài nhất kết thúc tại số 5 (vị trí 4) là?"
     },
     "sample": {
      "formula": "dp[i] = 1 + max dp[j] với j < i và a[j] < a[i], hoặc 1 nếu không có j nào. Hai vòng lặp O(n²); cách nhanh hơn dùng tìm nhị phân O(n log n). Bài mẫu bảng dp là [1,1,2,1,3,4,2,4].",
      "frames": [
       {
        "caption": "Được bỏ qua phần tử, không được đổi thứ tự.",
        "hi": [
         0
        ],
        "items": [
         3,
         1,
         4,
         1,
         5,
         9,
         2,
         6
        ],
        "label": "Hình A — Tám số, chọn dãy con tăng giữ thứ tự",
        "type": "array"
       },
       {
        "caption": "Tại 3: 1; tại 1: 1; tại 4: nối sau 3 hoặc 1 được 2; tại 1 thứ hai: 1.",
        "hi": [
         2
        ],
        "items": [
         1,
         1,
         2,
         1
        ],
        "label": "Hình B — Bảng độ dài đang điền",
        "labels": [
         "3",
         "1",
         "4",
         "1"
        ],
        "type": "bars"
       },
       {
        "caption": "5 nối sau 4 được 3; 9 nối sau 5 được 4: dãy 1, 4, 5, 9.",
        "hi": [
         5
        ],
        "items": [
         1,
         1,
         2,
         1,
         3,
         4
        ],
        "label": "Hình C — Tới 5 và 9, độ dài đạt 4",
        "labels": [
         "3",
         "1",
         "4",
         "1",
         "5",
         "9"
        ],
        "type": "bars"
       },
       {
        "caption": "2 nối sau 1 được 2; 6 nối sau 5 được 4. Đáp án độ dài 4.",
        "done": [
         5,
         7
        ],
        "items": [
         1,
         1,
         2,
         1,
         3,
         4,
         2,
         4
        ],
        "label": "Hình Z — Bảng đầy đủ, lớn nhất là 4",
        "labels": [
         "3",
         "1",
         "4",
         "1",
         "5",
         "9",
         "2",
         "6"
        ],
        "type": "bars"
       }
      ],
      "input": "a = [3, 1, 4, 1, 5, 9, 2, 6]",
      "output": "Độ dài tại mỗi vị trí: [1, 1, 2, 1, 3, 4, 2, 4]\nDãy con tăng dài nhất: 4",
      "problem": "Tìm độ dài dãy con tăng dài nhất của [3, 1, 4, 1, 5, 9, 2, 6] bằng quy hoạch động, ghi bảng độ dài tại mỗi vị trí.",
      "proof": "Dãy con tăng dài nhất kết thúc tại i hoặc chỉ gồm a[i], hoặc nối sau một dãy con kết thúc tại j < i với a[j] < a[i]; lấy j tốt nhất cho công thức dp. Mọi dãy con tăng đều kết thúc tại một vị trí nào đó nên đáp án là max dp bằng 4, đạt tại 9 và tại 6.",
      "pseudo": "dp[i] ← 1 cho mọi i\nLẶP i từ đầu tới cuối:\n    LẶP j < i:\n        NẾU a[j] < a[i]: dp[i] ← max(dp[i], dp[j] + 1)\nđáp án ← max dp",
      "python": "a = [3, 1, 4, 1, 5, 9, 2, 6]\ndp = [1] * len(a)\nfor i in range(len(a)):\n    for j in range(i):\n        if a[j] < a[i] and dp[j] + 1 > dp[i]:\n            dp[i] = dp[j] + 1\nprint(\"Độ dài tại mỗi vị trí:\", dp)\nprint(\"Dãy con tăng dài nhất:\", max(dp))",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi vị trí nối dài dãy con tốt nhất kết thúc ở số nhỏ hơn đứng trước; đáp án là độ dài lớn nhất trong bảng.]",
      "table": {
       "head": [
        "Vị trí",
        "Giá trị",
        "Nối sau tốt nhất",
        "dp"
       ],
       "rows": [
        [
         "0",
         "3",
         "Không có",
         "1"
        ],
        [
         "1",
         "1",
         "Không có",
         "1"
        ],
        [
         "2",
         "4",
         "3 hoặc 1 (dp 1)",
         "2"
        ],
        [
         "3",
         "1",
         "Không có",
         "1"
        ],
        [
         "4",
         "5",
         "4 (dp 2)",
         "3"
        ],
        [
         "5",
         "9",
         "5 (dp 3)",
         "4"
        ],
        [
         "6",
         "2",
         "1 (dp 1)",
         "2"
        ],
        [
         "7",
         "6",
         "5 (dp 3)",
         "4"
        ]
       ]
      },
      "variant": "Truy vết ngược để in một dãy con cụ thể đạt độ dài 4; đổi yêu cầu thành dãy con giảm dài nhất hoặc không giảm (cho phép bằng nhau) và sửa dấu so sánh."
     },
     "scenario": "Tám số 3, 1, 4, 1, 5, 9, 2, 6. Chọn một dãy con giữ nguyên thứ tự, tăng dần, dài nhất có thể: 1, 4, 5, 9 dài 4, hoặc 3, 4, 5, 6 cũng dài 4. Quy hoạch động tính cho mỗi vị trí độ dài dãy con tăng dài nhất kết thúc tại đó: nhìn mọi phần tử nhỏ hơn đứng trước, lấy độ dài lớn nhất cộng một. Đáp án là giá trị lớn nhất trong bảng.",
     "slug": "day-con-tang-dai-nhat",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Quy hoạch động hai vòng lặp trên dãy là dạng bài Bảng A kinh điển."
      },
      {
       "bang": "M1",
       "why": "Bảng độ dài và lập luận nối dãy tối ưu là tư duy quy hoạch động trực quan."
      }
     ],
     "title": "Dãy con tăng dài nhất"
    },
    {
     "code": "6.9",
     "exercises": [
      {
       "hint": "meo → keo thay m thành k: 1. ban → bang chèn g: 1.",
       "level": "Dễ",
       "task": "Khoảng cách chỉnh sửa giữa meo và keo, giữa ban và bang là bao nhiêu?"
      },
      {
       "hint": "Khoảng cách 1: thay c thành p. Bảng 4 × 4 ô.",
       "level": "Trung bình",
       "task": "Viết chương trình Python tính khoảng cách chỉnh sửa giữa \"hoc\" và \"hop\", in bảng."
      },
      {
       "hint": "Chuỗi rỗng thành chuỗi dài j cần j lần chèn; chuỗi dài i thành rỗng cần i lần xóa. Không cách nào ít hơn.",
       "level": "Nâng cao",
       "task": "Vì sao d[0][j] = j và d[i][0] = i? Giải thích bằng phép chèn và xóa thuần túy."
      },
      {
       "hint": "Mỗi từ khoảng 7 × 7 = 49 ô, tổng khoảng 490 000 ô, máy tính làm nhanh. Giảm chi phí bằng lọc từ có độ dài lệch quá ngưỡng hoặc cây Trie 3.13.",
       "level": "Chuyên sâu",
       "task": "Thiết kế gợi ý sửa lỗi: từ điển 10 000 từ, mỗi từ dài khoảng 6 ký tự. Ước lượng số ô bảng phải tính cho một lần gõ sai và cách giảm chi phí."
      }
     ],
     "goal": "Đo độ giống nhau của hai từ bằng số phép chèn, xóa, thay ký tự ít nhất, tính bằng bảng quy hoạch động hai chiều.",
     "grades": [
      5
     ],
     "links": [
      "6.5",
      "3.5",
      "3.13",
      "6.8"
     ],
     "misconception": {
      "right": "Chèn và xóa làm lệch vị trí: sach thành sao khác ở vị trí 3, 4 nhưng chỉ cần thay một, xóa một. Bảng hai chiều xét mọi cách căn chỉnh hai từ, không chỉ so từng vị trí.",
      "wrong": "Khoảng cách chỉnh sửa chỉ đếm số vị trí ký tự khác nhau."
     },
     "model": "editDistance",
     "predict": {
      "answer": 0,
      "explain": "s và a giữ nguyên, c thay thành o, h xóa đi: tổng hai phép. Không thể một phép vì hai từ khác nhau ở hai chỗ độc lập.",
      "options": [
       "2 phép: thay c thành o, xóa h",
       "1 phép",
       "4 phép, sửa mọi ký tự"
      ],
      "q": "Khoảng cách chỉnh sửa giữa sach và sao là bao nhiêu?"
     },
     "sample": {
      "formula": "d[i][j] = min(d[i−1][j] + 1 xóa, d[i][j−1] + 1 chèn, d[i−1][j−1] + (0 nếu ký tự giống, 1 nếu thay)). Bảng (m+1) × (n+1) ô, thời gian O(m × n). Bài mẫu 5 × 4 = 20 ô, đáp án 2.",
      "frames": [
       {
        "caption": "Biến chuỗi rỗng thành sao cần 3 lần chèn; biến sach thành rỗng cần 4 lần xóa.",
        "head": [
         "",
         "∅",
         "s",
         "a",
         "o"
        ],
        "hi": [
         0
        ],
        "items": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "·",
          "·",
          "·"
         ],
         [
          "a",
          "2",
          "·",
          "·",
          "·"
         ],
         [
          "c",
          "3",
          "·",
          "·",
          "·"
         ],
         [
          "h",
          "4",
          "·",
          "·",
          "·"
         ]
        ],
        "label": "Hình A — Bảng trống, hàng và cột đầu là chèn/xóa thuần túy",
        "rows": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "·",
          "·",
          "·"
         ],
         [
          "a",
          "2",
          "·",
          "·",
          "·"
         ],
         [
          "c",
          "3",
          "·",
          "·",
          "·"
         ],
         [
          "h",
          "4",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "sa thành sa không tốn phép nào: ô d[2][2] bằng 0 trên đường chéo.",
        "head": [
         "",
         "∅",
         "s",
         "a",
         "o"
        ],
        "hiCells": [
         [
          2,
          2
         ]
        ],
        "items": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "0",
          "1",
          "2"
         ],
         [
          "a",
          "2",
          "1",
          "0",
          "1"
         ],
         [
          "c",
          "3",
          "·",
          "·",
          "·"
         ],
         [
          "h",
          "4",
          "·",
          "·",
          "·"
         ]
        ],
        "label": "Hình B — Hai ký tự đầu khớp nhau, chi phí 0",
        "rows": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "0",
          "1",
          "2"
         ],
         [
          "a",
          "2",
          "1",
          "0",
          "1"
         ],
         [
          "c",
          "3",
          "·",
          "·",
          "·"
         ],
         [
          "h",
          "4",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Ô d[3][3] lấy từ ô chéo d[2][2] cộng 1 phép thay: bằng 1.",
        "head": [
         "",
         "∅",
         "s",
         "a",
         "o"
        ],
        "hiCells": [
         [
          3,
          3
         ]
        ],
        "items": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "0",
          "1",
          "2"
         ],
         [
          "a",
          "2",
          "1",
          "0",
          "1"
         ],
         [
          "c",
          "3",
          "2",
          "1",
          "1"
         ],
         [
          "h",
          "4",
          "·",
          "·",
          "·"
         ]
        ],
        "label": "Hình C — Thay c thành o tốn 1",
        "rows": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "0",
          "1",
          "2"
         ],
         [
          "a",
          "2",
          "1",
          "0",
          "1"
         ],
         [
          "c",
          "3",
          "2",
          "1",
          "1"
         ],
         [
          "h",
          "4",
          "·",
          "·",
          "·"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Xóa h thêm một phép: sach → sao trong hai phép sửa, và bảng chứng minh không ít hơn được.",
        "head": [
         "",
         "∅",
         "s",
         "a",
         "o"
        ],
        "hiCells": [
         [
          4,
          4
         ]
        ],
        "items": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "0",
          "1",
          "2"
         ],
         [
          "a",
          "2",
          "1",
          "0",
          "1"
         ],
         [
          "c",
          "3",
          "2",
          "1",
          "1"
         ],
         [
          "h",
          "4",
          "3",
          "2",
          "2"
         ]
        ],
        "label": "Hình Z — Ô góc cuối bằng 2",
        "rows": [
         [
          "∅",
          "0",
          "1",
          "2",
          "3"
         ],
         [
          "s",
          "1",
          "0",
          "1",
          "2"
         ],
         [
          "a",
          "2",
          "1",
          "0",
          "1"
         ],
         [
          "c",
          "3",
          "2",
          "1",
          "1"
         ],
         [
          "h",
          "4",
          "3",
          "2",
          "2"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "s = sach, t = sao",
      "output": "Bảng khoảng cách:\n[0, 1, 2, 3]\n[1, 0, 1, 2]\n[2, 1, 0, 1]\n[3, 2, 1, 1]\n[4, 3, 2, 2]\nKhoảng cách: 2",
      "problem": "Tính khoảng cách chỉnh sửa giữa sach và sao bằng bảng quy hoạch động, ghi toàn bộ bảng.",
      "proof": "Xét ký tự cuối của hai tiền tố: phép sửa cuối cùng hoặc xóa ký tự cuối của s, chèn ký tự cuối của t, hoặc khớp/thay hai ký tự cuối; ba trường hợp cho ba ứng viên trong công thức và lấy nhỏ nhất. Điền bảng theo thứ tự tăng dần bảo đảm các ô cần đã có; ô cuối d[4][3] = 2.",
      "pseudo": "d[0][j] ← j, d[i][0] ← i\nLẶP i, j tăng dần:\n    d[i][j] ← min(d[i−1][j] + 1,\n                  d[i][j−1] + 1,\n                  d[i−1][j−1] + (s[i] ≠ t[j]))",
      "python": "s, t = \"sach\", \"sao\"\nd = [[0] * (len(t) + 1) for _ in range(len(s) + 1)]\nfor i in range(len(s) + 1):\n    d[i][0] = i\nfor j in range(len(t) + 1):\n    d[0][j] = j\nfor i in range(1, len(s) + 1):\n    for j in range(1, len(t) + 1):\n        d[i][j] = min(d[i - 1][j] + 1,\n                      d[i][j - 1] + 1,\n                      d[i - 1][j - 1] + (s[i - 1] != t[j - 1]))\nprint(\"Bảng khoảng cách:\")\nfor hang in d:\n    print(hang)\nprint(\"Khoảng cách:\", d[len(s)][len(t)])",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi ô bảng là khoảng cách giữa hai tiền tố; lấy nhỏ nhất trong xóa, chèn, thay hoặc giữ ký tự.]",
      "table": {
       "head": [
        "Ô",
        "Ba ứng viên xóa / chèn / thay-giữ",
        "Giá trị"
       ],
       "rows": [
        [
         "d[1][1] s/s",
         "2 / 2 / 0 + 0",
         "0"
        ],
        [
         "d[2][2] a/a",
         "2 / 2 / 0 + 0",
         "0"
        ],
        [
         "d[3][3] c/o",
         "2 / 2 / 0 + 1",
         "1"
        ],
        [
         "d[4][3] h/o",
         "1 + 1 / 3 / 1 + 1",
         "2"
        ]
       ]
      },
      "variant": "Gợi ý sửa lỗi chính tả: tính khoảng cách từ từ gõ sai tới mọi từ trong từ điển nhỏ và chọn từ gần nhất; bàn về chi phí khi từ điển lớn."
     },
     "scenario": "Gõ sai một chữ, máy gợi ý từ đúng gần nhất. Khoảng cách chỉnh sửa giữa sach và sao: giữ s, a; thay c thành o; xóa h: hai phép sửa. Bảng quy hoạch động d[i][j] là khoảng cách giữa i ký tự đầu của từ một và j ký tự đầu của từ hai. Mỗi ô lấy nhỏ nhất trong ba lựa chọn: xóa, chèn, thay hoặc giữ. Ô góc dưới phải là đáp án.",
     "slug": "khoang-cach-chinh-sua",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng quy hoạch động hai chiều trên chuỗi là dạng bài nâng cao của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Ba lựa chọn xóa–chèn–thay và lấy nhỏ nhất là lập luận tối ưu từng ô bảng."
      }
     ],
     "title": "Khoảng cách chỉnh sửa — sửa chữ ít bước nhất"
    },
    {
     "code": "6.10",
     "exercises": [
      {
       "hint": "B bị kẹt. Đường tăng B–việc2–A–việc1 đảo thành A–1, B–2, đủ hai cặp.",
       "level": "Dễ",
       "task": "Bạn A làm việc 1, 2; bạn B chỉ việc 2. Ghép tham lam A nhận việc 2 trước thì sao, đường tăng sửa thế nào?"
      },
      {
       "hint": "Dùng thuật toán Kuhn như bài mẫu; kiểm tra mỗi việc tối đa một bạn, mỗi bạn tối đa một việc.",
       "level": "Trung bình",
       "task": "Viết chương trình Python ghép cặp cho 4 bạn đăng kí việc tự chọn, in số cặp tối đa."
      },
      {
       "hint": "Đường luân phiên cạnh chưa ghép và đã ghép, bắt đầu kết thúc bằng cạnh chưa ghép nên cạnh chưa ghép nhiều hơn cạnh đã ghép một. Đảo trạng thái biến chúng thành cặp mới, mọi bạn trên đường vẫn có việc.",
       "level": "Nâng cao",
       "task": "Vì sao đảo trạng thái dọc đường tăng không làm ai mất việc mà số cặp tăng một?"
      },
      {
       "hint": "Nguồn nối tới mỗi học sinh sức chứa 1, cạnh đăng kí sức chứa 1, việc nối tới đích sức chứa 1. Luồng cực đại nguyên bằng số cặp tối đa.",
       "level": "Chuyên sâu",
       "task": "So sánh ghép cặp hai phía với luồng cực đại 5.11: mô hình hóa ghép cặp thành mạng luồng thế nào?"
      }
     ],
     "goal": "Ghép tối đa học sinh với việc trực nhật mỗi người một việc bằng đường tăng luân phiên: khi việc đã có người, thử chuyển người cũ sang việc khác.",
     "grades": [
      5
     ],
     "links": [
      "5.11",
      "4.5",
      "6.4",
      "5.2"
     ],
     "misconception": {
      "right": "An nhận việc 1 trước làm Bình mất việc duy nhất của mình. Tối ưu toàn cục đôi khi cần người tới trước nhường việc, đường tăng tìm đúng cách nhường đó.",
      "wrong": "Ghép tham lam ai tới trước nhận việc trước là tối ưu vì không ai bị thiệt."
     },
     "model": "bipartiteMatching",
     "predict": {
      "answer": 0,
      "explain": "Đường tăng Bình–việc1–An–việc2 luân phiên cạnh chưa ghép và đã ghép; đảo trạng thái dọc đường tăng số cặp thêm một mà không ai mất việc.",
      "options": [
       "Chuyển An sang việc 2, Bình nhận việc 1",
       "Bình đứng ngoài, giữ An ở việc 1",
       "Cả hai cùng làm việc 1"
      ],
      "q": "An đã nhận việc 1, Bình chỉ làm được việc 1, An còn làm được việc 2. Cách ghép cả hai là gì?"
     },
     "sample": {
      "formula": "Thuật toán Kuhn thử đường tăng cho từng học sinh: O(V × E). Bài mẫu 3 học sinh, 5 cạnh đăng kí, một lần sắp xếp lại bằng đường tăng.",
      "frames": [
       {
        "caption": "Cạnh nối bạn với việc bạn làm được.",
        "edges": [
         [
          "An",
          "V1"
         ],
         [
          "An",
          "V2"
         ],
         [
          "Binh",
          "V1"
         ],
         [
          "Chi",
          "V2"
         ],
         [
          "Chi",
          "V3"
         ]
        ],
        "label": "Hình A — Đồ thị hai phía học sinh và việc",
        "nodes": [
         {
          "id": "An",
          "label": "An",
          "x": 120,
          "y": 70
         },
         {
          "id": "Binh",
          "label": "Binh",
          "x": 120,
          "y": 175
         },
         {
          "id": "Chi",
          "label": "Chi",
          "x": 120,
          "y": 280
         },
         {
          "id": "V1",
          "label": "V1",
          "x": 500,
          "y": 70
         },
         {
          "id": "V2",
          "label": "V2",
          "x": 500,
          "y": 175
         },
         {
          "id": "V3",
          "label": "V3",
          "x": 500,
          "y": 280
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Bình chỉ có cạnh tới việc 1 đã có người.",
        "edges": [
         [
          "An",
          "V1"
         ],
         [
          "An",
          "V2"
         ],
         [
          "Binh",
          "V1"
         ],
         [
          "Chi",
          "V2"
         ],
         [
          "Chi",
          "V3"
         ]
        ],
        "hi": [
         1
        ],
        "label": "Hình B — Tham lam An nhận việc 1, Bình bị kẹt",
        "nodes": [
         {
          "id": "An",
          "label": "An",
          "x": 120,
          "y": 70
         },
         {
          "id": "Binh",
          "label": "Binh",
          "x": 120,
          "y": 175
         },
         {
          "id": "Chi",
          "label": "Chi",
          "x": 120,
          "y": 280
         },
         {
          "id": "V1",
          "label": "V1",
          "x": 500,
          "y": 70
         },
         {
          "id": "V2",
          "label": "V2",
          "x": 500,
          "y": 175
         },
         {
          "id": "V3",
          "label": "V3",
          "x": 500,
          "y": 280
         }
        ],
        "selectedEdges": [
         [
          "An",
          "V1"
         ]
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Đảo trạng thái dọc đường: Bình–V1 và An–V2 thành cặp, An–V1 bỏ.",
        "edges": [
         [
          "An",
          "V1"
         ],
         [
          "An",
          "V2"
         ],
         [
          "Binh",
          "V1"
         ],
         [
          "Chi",
          "V2"
         ],
         [
          "Chi",
          "V3"
         ]
        ],
        "label": "Hình C — Đường tăng Bình–V1–An–V2",
        "nodes": [
         {
          "id": "An",
          "label": "An",
          "x": 120,
          "y": 70
         },
         {
          "id": "Binh",
          "label": "Binh",
          "x": 120,
          "y": 175
         },
         {
          "id": "Chi",
          "label": "Chi",
          "x": 120,
          "y": 280
         },
         {
          "id": "V1",
          "label": "V1",
          "x": 500,
          "y": 70
         },
         {
          "id": "V2",
          "label": "V2",
          "x": 500,
          "y": 175
         },
         {
          "id": "V3",
          "label": "V3",
          "x": 500,
          "y": 280
         }
        ],
        "path": [
         "Binh",
         "V1",
         "An",
         "V2"
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "An–2, Bình–1, Chi–3: mọi bạn có việc, mọi việc có người.",
        "done": [
         0,
         1,
         2,
         3,
         4,
         5
        ],
        "edges": [
         [
          "An",
          "V1"
         ],
         [
          "An",
          "V2"
         ],
         [
          "Binh",
          "V1"
         ],
         [
          "Chi",
          "V2"
         ],
         [
          "Chi",
          "V3"
         ]
        ],
        "label": "Hình Z — Ba cặp hoàn hảo",
        "nodes": [
         {
          "id": "An",
          "label": "An",
          "x": 120,
          "y": 70
         },
         {
          "id": "Binh",
          "label": "Binh",
          "x": 120,
          "y": 175
         },
         {
          "id": "Chi",
          "label": "Chi",
          "x": 120,
          "y": 280
         },
         {
          "id": "V1",
          "label": "V1",
          "x": 500,
          "y": 70
         },
         {
          "id": "V2",
          "label": "V2",
          "x": 500,
          "y": 175
         },
         {
          "id": "V3",
          "label": "V3",
          "x": 500,
          "y": 280
         }
        ],
        "selectedEdges": [
         [
          "An",
          "V2"
         ],
         [
          "Binh",
          "V1"
         ],
         [
          "Chi",
          "V3"
         ]
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "dang_ki = An:[1,2], Binh:[1], Chi:[2,3]",
      "output": "Ghép cặp: An-2, Binh-1, Chi-3\nSố cặp: 3",
      "problem": "An làm được việc 1, 2; Bình chỉ việc 1; Chi việc 2, 3. Tìm cách ghép tối đa mỗi bạn một việc bằng đường tăng.",
      "proof": "Đảo trạng thái cạnh dọc đường tăng luân phiên bắt đầu và kết thúc bằng cạnh chưa ghép làm số cặp tăng đúng một, mọi bạn đang có việc vẫn có việc. Khi không còn đường tăng cho bạn nào, ghép cặp là tối đa theo định lí Berge. Ba cặp đạt giới hạn trên min(3 bạn, 3 việc) nên tối ưu.",
      "pseudo": "LẶP QUA từng học sinh:\n    tìm đường tăng luân phiên tới việc còn trống\n    NẾU có: đảo trạng thái cạnh dọc đường, số cặp tăng 1",
      "python": "dang_ki = {\"An\": [1, 2], \"Binh\": [1], \"Chi\": [2, 3]}\nviec_cua = {}\ndef thu(ban, da_tham):\n    for viec in dang_ki[ban]:\n        if viec in da_tham:\n            continue\n        da_tham.add(viec)\n        if viec not in viec_cua or thu(viec_cua[viec], da_tham):\n            viec_cua[viec] = ban\n            return True\n    return False\nfor ban in dang_ki:\n    thu(ban, set())\ncap = sorted((ban, viec) for viec, ban in viec_cua.items())\nprint(\"Ghép cặp:\", \", \".join(b + \"-\" + str(v) for b, v in cap))\nprint(\"Số cặp:\", len(cap))",
      "scratch": "khi bấm cờ xanh\nnói [Bạn mới muốn việc đã có người thì tìm đường nhường việc luân phiên; đảo trạng thái dọc đường tăng thêm một cặp.]",
      "table": {
       "head": [
        "Bước",
        "Diễn biến",
        "Số cặp"
       ],
       "rows": [
        [
         "An tới",
         "An nhận việc 1",
         "1"
        ],
        [
         "Bình tới",
         "Việc 1 đã có An, tìm đường tăng Bình–V1–An–V2",
         "1"
        ],
        [
         "Đảo đường tăng",
         "An chuyển việc 2, Bình nhận việc 1",
         "2"
        ],
        [
         "Chi tới",
         "Chi nhận việc 3 còn trống",
         "3"
        ]
       ]
      },
      "variant": "Phân công trực nhật cả lớp với việc có số chỗ lớn hơn một: tách việc thành nhiều chỗ hoặc chuyển thành luồng cực đại 5.11."
     },
     "scenario": "Ba bạn An, Bình, Chi đăng kí việc trực: An làm được việc 1 hoặc 2, Bình chỉ việc 1, Chi việc 2 hoặc 3. Ghép tham lam An vào việc 1 trước thì Bình hết việc, chỉ ghép được hai cặp. Đường tăng cứu nguy: Bình muốn việc 1, An chuyển sang việc 2, cả hai đều có việc; Chi nhận việc 3. Ba cặp hoàn hảo nhờ biết nhường và sắp xếp lại thay vì giữ chết lựa chọn đầu.",
     "slug": "ghep-cap-hai-phia",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đệ quy tìm đường tăng Kuhn là bài đồ thị nâng cao của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Nhường việc để tối ưu toàn cục là lập luận tổ hợp và công bằng trong phân công."
      }
     ],
     "title": "Ghép cặp hai phía — mỗi người một việc"
    },
    {
     "code": "6.11",
     "exercises": [
      {
       "hint": "Tham lam xuống vị trí 1 cao 3, hai bên 5 và 4 đều cao hơn nên kẹt. Thấp nhất thật vị trí 3 cao 1.",
       "level": "Dễ",
       "task": "Địa hình [5, 3, 4, 1, 2], leo đồi tham lam từ vị trí 0 kẹt ở đâu, điểm thấp nhất thật ở đâu?"
      },
      {
       "hint": "Dùng lại code bài mẫu đổi seed; ghi nhận hạt giống nào thoát được thung lũng cục bộ.",
       "level": "Trung bình",
       "task": "Viết chương trình Python ủ mô phỏng trên địa hình bài mẫu với hạt giống tự chọn, in vị trí tốt nhất."
      },
      {
       "hint": "Nguội nhanh, xác suất nhận bước xấu về 0 sớm, kẹt thung lũng cục bộ như tham lam. Nguội chậm khám phá lâu, chất lượng tốt hơn nhưng tốn nhiều bước.",
       "level": "Nâng cao",
       "task": "Vì sao nguội quá nhanh làm ủ mô phỏng giống leo đồi tham lam, nguội quá chậm tốn thời gian?"
      },
      {
       "hint": "Xếp lịch học toàn trường hoặc tuyến giao hàng trăm điểm: không gian nghiệm khổng lồ, quy hoạch động bùng nổ. Ủ mô phỏng cho nghiệm tốt trong thời gian cho phép.",
       "level": "Chuyên sâu",
       "task": "Nêu một bài toán thật hợp với ủ mô phỏng hơn quy hoạch động, giải thích vì sao phương pháp chính xác bất khả thi ở đó."
      }
     ],
     "goal": "Tìm điểm thấp nhất của địa hình nhiều thung lũng bằng cách thỉnh thoảng chấp nhận bước đi lên khi còn nóng, nguội dần thì chỉ nhận bước tốt hơn.",
     "grades": [
      5
     ],
     "links": [
      "6.1",
      "6.5",
      "6.3"
     ],
     "misconception": {
      "right": "Ủ mô phỏng là phương pháp gần đúng xác suất: chạy đủ lâu và nguội đủ chậm thì xác suất tới tối ưu cao, nhưng một lần chạy cụ thể vẫn có thể kẹt. Nó được chọn khi bài toán quá lớn cho phương pháp chính xác.",
      "wrong": "Ủ mô phỏng bảo đảm tìm đúng điểm tối ưu toàn cục như quy hoạch động."
     },
     "model": "simulatedAnnealing",
     "predict": {
      "answer": 0,
      "explain": "Xác suất chấp nhận bước xấu là exp(−ΔE/T) = exp(−0,4) ≈ 0,67 khi còn nóng. Nguội dần, xác suất này tiến về 0.",
      "options": [
       "exp(−1/2,5) ≈ 0,67, khá cao",
       "0, không bao giờ đi lên",
       "1, luôn đi lên"
      ],
      "q": "Đang ở thung lũng cục bộ cao 2, bước lên đồi cao 3 tốn ΔE = 1. Nhiệt độ T = 2,5, xác suất chấp nhận bước lên xấp xỉ?"
     },
     "sample": {
      "formula": "Mỗi bước đề xuất một vị trí kề, chấp nhận nếu tốt hơn hoặc với xác suất exp(−ΔE/T); T giảm theo lịch nguội. Chi phí bằng số bước chạy. Không bảo đảm tối ưu trong thời gian hữu hạn.",
      "frames": [
       {
        "caption": "Thùng lũng cục bộ vị trí 2 cao 2, thung lũng toàn cục vị trí 6 cao 1, ngăn bởi đồi cao 5.",
        "hi": [
         2,
         6
        ],
        "items": [
         6,
         4,
         2,
         3,
         5,
         3,
         1,
         4,
         7
        ],
        "label": "Hình A — Địa hình hai thung lũng",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8"
        ],
        "type": "bars"
       },
       {
        "caption": "Từ 0 xuống 1 rồi 2, hai bên đều cao hơn nên tham lam dừng tại cao 2.",
        "hi": [
         2
        ],
        "items": [
         6,
         4,
         2,
         3,
         5,
         3,
         1,
         4,
         7
        ],
        "label": "Hình B — Leo đồi tham lam kẹt ở vị trí 2",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8"
        ],
        "type": "bars"
       },
       {
        "caption": "Hành trình hạt giống 4 leo lên vị trí 3, 4 rồi xuống 5, 6 khi nhiệt độ còn đủ cao.",
        "hi": [
         3,
         4,
         5
        ],
        "items": [
         6,
         4,
         2,
         3,
         5,
         3,
         1,
         4,
         7
        ],
        "label": "Hình C — Còn nóng, chấp nhận leo qua đồi",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8"
        ],
        "type": "bars"
       },
       {
        "caption": "Nhiệt độ thấp dần, bước xấu bị từ chối, thuật toán ở lại thung lũng toàn cục.",
        "done": [
         6
        ],
        "items": [
         6,
         4,
         2,
         3,
         5,
         3,
         1,
         4,
         7
        ],
        "label": "Hình Z — Nguội dần, ổn định ở vị trí 6 cao 1",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7",
         "8"
        ],
        "type": "bars"
       }
      ],
      "input": "do_cao = [6, 4, 2, 3, 5, 3, 1, 4, 7], T0 = 2.5, seed = 4",
      "output": "Vị trí tốt nhất: 6, do cao 1\nVị trí kết thúc: 6",
      "problem": "Địa hình độ cao [6, 4, 2, 3, 5, 3, 1, 4, 7], bắt đầu vị trí 0, nhiệt độ đầu 2,5 giảm nhân 0,92 mỗi bước, 60 bước, hạt giống ngẫu nhiên 4. Ghi vị trí tốt nhất tìm được.",
      "proof": "Hành trình hạt giống 4 kiểm chứng được bằng chương trình: thoát thung lũng cục bộ nhờ chấp nhận bước lên khi T còn cao, tới vị trí 6 cao 1 là thấp nhất toàn địa hình, rồi ở lại khi nguội. Hạt giống khác có thể kẹt ở vị trí 2, cho thấy đây là phương pháp xác suất, chạy lại nhiều lần tăng cơ hội thành công.",
      "pseudo": "x ← điểm bắt đầu, T ← T đầu\nLẶP đủ số bước:\n    đề xuất y kề x, ΔE ← độ cao(y) − độ cao(x)\n    NẾU ΔE ≤ 0 hoặc số ngẫu nhiên < exp(−ΔE/T): x ← y\n    T ← T × hệ số nguội",
      "python": "import math\nimport random\ndo_cao = [6, 4, 2, 3, 5, 3, 1, 4, 7]\nrandom.seed(4)\nx = 0\ntot_nhat = 0\nT = 2.5\nfor _ in range(60):\n    y = max(0, min(8, x + random.choice([-1, 1])))\n    dE = do_cao[y] - do_cao[x]\n    if dE <= 0 or random.random() < math.exp(-dE / T):\n        x = y\n    if do_cao[x] < do_cao[tot_nhat]:\n        tot_nhat = x\n    T = T * 0.92\nprint(\"Vị trí tốt nhất:\", str(tot_nhat) + \", do cao\", do_cao[tot_nhat])\nprint(\"Vị trí kết thúc:\", x)",
      "scratch": "khi bấm cờ xanh\nnói [Còn nóng thì thỉnh thoảng chấp nhận bước đi lên để thoát thung lũng cục bộ; nguội dần chỉ nhận bước tốt hơn.]",
      "table": {
       "head": [
        "Giai đoạn",
        "Nhiệt độ",
        "Diễn biến"
       ],
       "rows": [
        [
         "Nóng",
         "2,5",
         "Xuống thung lũng cục bộ vị trí 2, vẫn dám leo lên"
        ],
        [
         "Ấm",
         "Khoảng 1,2",
         "Leo qua đồi vị trí 3, 4 sang sườn bên kia"
        ],
        [
         "Nguội",
         "Dưới 0,3",
         "Xuống vị trí 6 cao 1, từ chối bước lên"
        ],
        [
         "Kết thúc 60 bước",
         "Khoảng 0,017",
         "Ổn định ở vị trí 6, tốt nhất cao 1"
        ]
       ]
      },
      "variant": "Đổi hạt giống và đếm tỉ lệ lần chạy thoát thung lũng cục bộ; thử lịch nguội nhanh hơn, chậm hơn để thấy đánh đổi thời gian và chất lượng."
     },
     "scenario": "Địa hình chín vị trí có độ cao 6, 4, 2, 3, 5, 3, 1, 4, 7. Leo đồi tham lam từ vị trí 0 đi xuống 4, 2 rồi kẹt ở thung lũng cục bộ vị trí 2 cao 2, vì hai bên đều cao hơn. Điểm thấp nhất thật ở vị trí 6 cao 1, sau ngọn đồi cao 5. Ủ mô phỏng mượn ý luyện kim: khi nhiệt độ còn cao, thỉnh thoảng chấp nhận bước đi lên với xác suất exp(−ΔE/T) để thoát thung lũng cục bộ; nguội dần, thuật toán ổn định ở vùng tốt. Với hạt giống ngẫu nhiên 4, hành trình thoát được và tới vị trí 6; hạt giống khác có thể kẹt, đó là bản chất xác suất của phương pháp.",
     "slug": "u-mo-phong",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Vòng lặp xác suất với exp và hạt giống cố định để tái lập là bài Python nâng cao."
      },
      {
       "bang": "M1",
       "why": "Thùng lũng cục bộ, xác suất chấp nhận và lịch nguội là tư duy tối ưu gần đúng."
      }
     ],
     "title": "Ủ mô phỏng — dám đi xuống để leo cao hơn"
    },
    {
     "code": "6.12",
     "exercises": [
      {
       "hint": "7 vào thùng một, 4 mở thùng hai, 3 vào thùng một (đầy 10), 2 vào thùng hai: hai thùng [7,3], [4,2], tối ưu vì tổng 16 cần ít nhất hai thùng.",
       "level": "Dễ",
       "task": "Đóng món [7, 4, 3, 2] vào thùng chứa 10 bằng First Fit Decreasing, ghi các thùng."
      },
      {
       "hint": "FFD cho [8,4], [6,5], [3,2,2]... kiểm tra bằng chương trình: 8+4=12, 6+5=11, còn 3,2,2 vào thùng ba tổng 7, ba thùng.",
       "level": "Trung bình",
       "task": "Viết chương trình Python đóng thùng cho món [8, 6, 5, 4, 3, 2, 2] sức chứa 12."
      },
      {
       "hint": "Món nhỏ lấp chỗ trống sớm làm chỗ còn lại vụn, món lớn sau không vừa thùng nào phải mở thùng mới. Món lớn trước giữ chỗ trống nguyên khối cho món nhỏ lấp sau.",
       "level": "Nâng cao",
       "task": "Vì sao xếp món lớn trước thường tốt hơn món nhỏ trước? Liên hệ chỗ trống bị chia vụn."
      },
      {
       "hint": "Món [6, 6, 6] sức chứa 10: tổng 18, chặn dưới 2 thùng, nhưng mỗi thùng chỉ chứa một món 6 nên cần 3 thùng.",
       "level": "Chuyên sâu",
       "task": "Chứng minh chặn dưới trần(tong/sức chứa) không phải lúc nào cũng đạt được: cho ví dụ món không đóng vừa số thùng bằng chặn dưới."
      }
     ],
     "goal": "Đóng các món đồ vào ít thùng nhất bằng cách xếp món lớn trước rồi đặt mỗi món vào thùng đầu tiên còn chỗ, và chứng minh tối ưu bằng chặn dưới tổng kích thước.",
     "grades": [
      4,
      5
     ],
     "links": [
      "6.1",
      "2.2",
      "6.3"
     ],
     "misconception": {
      "right": "Đóng thùng là bài toán khó, thuật toán tham lam này cho kết quả tốt nhưng không bảo đảm tối ưu mọi trường hợp. Bài mẫu tối ưu nhờ đạt chặn dưới tổng kích thước, không phải nhờ thuật toán luôn đúng.",
      "wrong": "First Fit Decreasing luôn cho số thùng tối ưu."
     },
     "model": "binPacking",
     "predict": {
      "answer": 0,
      "explain": "Hai thùng chứa tối đa 20 nhỏ hơn tổng 25 nên cần ít nhất 3 thùng. Chặn dưới này chứng minh cách đóng 3 thùng là tối ưu.",
      "options": [
       "3 thùng, vì 2 thùng chỉ chứa tối đa 20",
       "2 thùng nếu xếp khéo",
       "7 thùng, mỗi món một thùng"
      ],
      "q": "Tổng kích thước các món là 25, thùng chứa 10. Ít nhất cần mấy thùng?"
     },
     "sample": {
      "formula": "Sắp xếp giảm dần O(n log n), mỗi món quét các thùng đã mở tìm chỗ: O(n²) đơn giản. Chặn dưới số thùng là trần của tổng kích thước chia sức chứa: trần(25/10) = 3.",
      "frames": [
       {
        "bins": [
         {
          "items": [
           6,
           5,
           4,
           3,
           3,
           2,
           2
          ],
          "label": "Chưa đóng",
          "total": 25
         }
        ],
        "caption": "Món lớn 6, 5 xếp trước khi thùng còn trống nhiều.",
        "hi": [
         0
        ],
        "label": "Hình A — Bảy món đã xếp giảm dần",
        "type": "bins"
       },
       {
        "bins": [
         {
          "items": [
           6
          ],
          "label": "Thùng 1",
          "total": 6
         },
         {
          "items": [
           5
          ],
          "label": "Thùng 2",
          "total": 5
         }
        ],
        "caption": "6 vào thùng một, 5 không vừa thùng một (còn 4) nên mở thùng hai.",
        "hi": [
         0,
         1
        ],
        "label": "Hình B — Món 6 và 5 mở hai thùng",
        "type": "bins"
       },
       {
        "bins": [
         {
          "items": [
           6,
           4
          ],
          "label": "Thùng 1",
          "total": 10
         },
         {
          "items": [
           5,
           3
          ],
          "label": "Thùng 2",
          "total": 8
         },
         {
          "items": [
           3
          ],
          "label": "Thùng 3",
          "total": 3
         }
        ],
        "caption": "4 vừa đúng chỗ trống thùng một; các món 3, 3, 2, 2 lần lượt vào thùng đầu tiên còn chỗ.",
        "hi": [
         0
        ],
        "label": "Hình C — Món 4 lấp đầy thùng một",
        "type": "bins"
       },
       {
        "bins": [
         {
          "items": [
           6,
           4
          ],
          "label": "Thùng 1",
          "total": 10
         },
         {
          "items": [
           5,
           3,
           2
          ],
          "label": "Thùng 2",
          "total": 10
         },
         {
          "items": [
           3,
           2
          ],
          "label": "Thùng 3",
          "total": 5
         }
        ],
        "caption": "Thùng một và hai đầy 10, thùng ba chứa 5. Ba thùng bằng chặn dưới nên tối ưu.",
        "hi": [
         0,
         1
        ],
        "label": "Hình Z — Ba thùng, hai thùng đầy chặt",
        "type": "bins"
       }
      ],
      "input": "mon = [6, 5, 4, 3, 3, 2, 2], suc_chua = 10",
      "output": "Thùng 1: [6, 4] tổng 10\nThùng 2: [5, 3, 2] tổng 10\nThùng 3: [3, 2] tổng 5\nSố thùng: 3",
      "problem": "Đóng các món kích thước [6, 5, 4, 3, 3, 2, 2] vào thùng sức chứa 10 bằng First Fit Decreasing, chứng minh số thùng tối ưu.",
      "proof": "Cách đóng dùng 3 thùng hợp lệ, mọi thùng không vượt sức chứa 10. Hai thùng chứa tối đa 20 nhỏ hơn tổng kích thước 25 nên không cách đóng nào dùng 2 thùng. Ba thùng đạt chặn dưới nên tối ưu.",
      "pseudo": "xếp món giảm dần theo kích thước\nLẶP QUA từng món:\n    đặt vào thùng đầu tiên còn đủ chỗ\n    không thùng nào đủ: mở thùng mới",
      "python": "mon = [6, 5, 4, 3, 3, 2, 2]\nsuc_chua = 10\nthung = []\nfor m in sorted(mon, reverse=True):\n    for t in thung:\n        if sum(t) + m <= suc_chua:\n            t.append(m)\n            break\n    else:\n        thung.append([m])\nfor i, t in enumerate(thung, 1):\n    print(\"Thùng\", str(i) + \":\", t, \"tổng\", sum(t))\nprint(\"Số thùng:\", len(thung))",
      "scratch": "khi bấm cờ xanh\nnói [Xếp món lớn trước, mỗi món vào thùng đầu tiên còn đủ chỗ; hết chỗ mới mở thùng mới.]",
      "table": {
       "head": [
        "Món đóng",
        "Thùng chọn",
        "Chỗ trống còn lại các thùng"
       ],
       "rows": [
        [
         "6",
         "Mở thùng 1",
         "4"
        ],
        [
         "5",
         "Mở thùng 2 (thùng 1 còn 4)",
         "4, 5"
        ],
        [
         "4",
         "Thùng 1",
         "0, 5"
        ],
        [
         "3",
         "Thùng 2",
         "0, 2"
        ],
        [
         "3",
         "Mở thùng 3",
         "0, 2, 7"
        ],
        [
         "2",
         "Thùng 2",
         "0, 0, 7"
        ],
        [
         "2",
         "Thùng 3",
         "0, 0, 5"
        ]
       ]
      },
      "variant": "Đóng sách vào hộp, xếp lớp học vào phòng theo sĩ số, chia file vào đĩa: cùng một bài toán. Thử thứ tự món tăng dần để thấy số thùng có thể tăng."
     },
     "scenario": "Bảy món đồ kích thước 6, 5, 4, 3, 3, 2, 2 đóng vào thùng sức chứa 10. Đóng theo thứ tự bất kì dễ lãng phí chỗ trống. First Fit Decreasing xếp món giảm dần trước, món lớn khó xếp được ưu tiên, rồi đặt mỗi món vào thùng đầu tiên còn đủ chỗ: thùng một 6 + 4, thùng hai 5 + 3 + 2, thùng ba 3 + 2. Ba thùng, và không thể ít hơn vì tổng kích thước 25 cần ít nhất ba thùng sức chứa 10.",
     "slug": "dong-thung",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Sắp xếp giảm dần và vòng lặp tìm thùng đầu tiên còn chỗ là bài Python thực tế của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Chặn dưới bằng tổng kích thước và phản ví dụ không đạt chặn dưới là lập luận tối ưu đẹp."
      }
     ],
     "title": "Đóng thùng — First Fit Decreasing"
    }
   ],
   "slug": "toi-uu-tham-lam",
   "status": "sau",
   "tag": "Chọn tốt nhất trong giới hạn"
  },
  {
   "color": "#db2777",
   "desc": "Mảng, ngăn xếp, hàng đợi, danh sách liên kết, hàng đợi ưu tiên, Union–Find, cây Fenwick và ma trận thưa: dữ liệu cất thế nào thì thuật toán chạy thế ấy.",
   "id": 7,
   "name": "Cấu trúc dữ liệu",
   "nodes": [
    {
     "code": "7.1",
     "exercises": [
      {
       "hint": "Phần tử đầu là b[0], phần tử cuối là b[-1] hoặc b[len(b) - 1].",
       "level": "Dễ",
       "task": "Cho b = [5, 9, 2, 7]. In phần tử đầu, phần tử cuối và độ dài của b bằng Python."
      },
      {
       "hint": "Chèn tại vị trí 1 của danh sách 4 phần tử dịch 4 − 1 = 3 phần tử.",
       "level": "Trung bình",
       "task": "Danh sách điểm [8, 6, 10, 7]: chèn điểm 9 vào vị trí 1 rồi thêm điểm 5 vào cuối. Viết chương trình, in danh sách sau mỗi bước và cho biết bước chèn dịch mấy phần tử."
      },
      {
       "hint": "Áp dụng công thức n − p cho từng vị trí: 1 000, 500 và 0.",
       "level": "Nâng cao",
       "task": "Một danh sách có 1 000 phần tử. So sánh số phần tử phải dịch khi chèn vào vị trí 0, vị trí 500 và cuối danh sách. Rút ra quy luật chung theo n và p."
      },
      {
       "hint": "Dịch từ phần tử cuối xuống để không ghi đè phần tử chưa kịp dời — giống hệt lí do biến tạm ở nút 1.4.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình tự chèn một số x vào vị trí p của danh sách mà không dùng insert: thêm một ô trống ở cuối, dịch ngược từ cuối về p, rồi đặt x vào ô p. Đếm và in số lần dịch, kiểm tra với bài mẫu (kết quả phải dịch 3 lần)."
      }
     ],
     "goal": "Hiểu mảng/danh sách cất các phần tử trong những ô nhớ liên tiếp có đánh số vị trí từ 0, nên lấy theo vị trí thì tức thì, còn chèn/xóa ở giữa phải dịch các phần tử phía sau.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "3.1",
      "2.3",
      "7.2",
      "7.3"
     ],
     "misconception": {
      "right": "Vị trí đếm từ 0: a[0] là phần tử đầu, a[3] là phần tử thứ tư. Lấy theo vị trí chỉ cần một phép tính địa chỉ nên tức thì O(1), nhưng chèn ở vị trí p phải dịch n − p phần tử phía sau, càng chèn gần đầu càng tốn công.",
      "wrong": "Vị trí đầu tiên của danh sách là vị trí 1, và chèn vào giữa cũng nhanh như lấy một phần tử ra xem."
     },
     "model": "arrayList",
     "predict": {
      "answer": 1,
      "explain": "Chèn không ghi đè: các phần tử từ vị trí 2 trở đi (8, 35, 19) đều phải xích sang phải một ô để trống ô số 2 cho 99. Số phần tử phải dịch là 5 − 2 = 3.",
      "options": [
       "0 phần tử, chỉ ghi đè lên số 8",
       "3 phần tử: 8, 35 và 19",
       "5 phần tử, cả danh sách"
      ],
      "q": "Danh sách a = [14, 27, 8, 35, 19]. Chèn số 99 vào vị trí 2 thì có bao nhiêu phần tử phải dịch sang phải một ô?"
     },
     "sample": {
      "formula": "Địa chỉ của a[i] = địa chỉ đầu + i × cỡ một ô, nên lấy theo vị trí tốn O(1). Chèn vào vị trí p của danh sách n phần tử phải dịch n − p phần tử: ở bài mẫu 5 − 2 = 3. Thêm vào cuối dịch 0 phần tử.",
      "frames": [
       {
        "caption": "Mỗi phần tử nằm trong một ô có số vị trí (chỉ số) đếm từ 0. Ô số 3 chứa 35.",
        "hi": [
         3
        ],
        "items": [
         "14",
         "27",
         "8",
         "35",
         "19"
        ],
        "label": "Hình A — Năm ô nhớ liên tiếp",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4"
        ],
        "type": "array"
       },
       {
        "caption": "Máy tính địa chỉ ô số 3 bằng một phép nhân rồi tới thẳng, không xét các ô trước. Chi phí O(1) dù danh sách dài bao nhiêu.",
        "hi": [
         3
        ],
        "items": [
         "14",
         "27",
         "8",
         "35",
         "19"
        ],
        "label": "Hình B — Lấy a[3] tức thì",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4"
        ],
        "pointers": {
         "a[3]": 3
        },
        "type": "array"
       },
       {
        "caption": "Ba phần tử 8, 35, 19 phải xích sang phải một ô (5 − 2 = 3 lần dịch) để nhường ô số 2 cho 99.",
        "hi": [
         2,
         3,
         4,
         5
        ],
        "items": [
         "14",
         "27",
         "99",
         "8",
         "35",
         "19"
        ],
        "label": "Hình C — Chèn 99 vào vị trí 2",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5"
        ],
        "type": "array"
       },
       {
        "caption": "Thêm vào cuối không phải dịch phần tử nào: danh sách dài 7 phần tử. Đây là lí do append rất rẻ, còn chèn đầu danh sách thì đắt.",
        "hi": [
         6
        ],
        "items": [
         "14",
         "27",
         "99",
         "8",
         "35",
         "19",
         "42"
        ],
        "label": "Hình Z — Thêm 42 vào cuối",
        "labels": [
         "0",
         "1",
         "2",
         "3",
         "4",
         "5",
         "6"
        ],
        "type": "array"
       }
      ],
      "input": "a = [14, 27, 8, 35, 19]; lấy a[3]; chèn 99 tại vị trí 2; thêm 42 vào cuối",
      "output": "35\n[14, 27, 99, 8, 35, 19]\n[14, 27, 99, 8, 35, 19, 42]\n7",
      "problem": "Cho danh sách a = [14, 27, 8, 35, 19]. Hãy: (1) lấy phần tử ở vị trí 3; (2) chèn số 99 vào vị trí 2; (3) thêm số 42 vào cuối danh sách. Sau mỗi thao tác, in danh sách và đếm số phần tử phải dịch chuyển.",
      "proof": "Các ô nhớ liên tiếp và bằng nhau nên vị trí i luôn cách ô đầu đúng i ô: một phép nhân chở ngày địa chỉ, không phụ thuộc danh sách dài 5 hay 5 triệu phần tử. Ngược lại, khi chèn vào vị trí 2, ba phần tử 8, 35, 19 đang chiếm các ô 2, 3, 4; nếu không dịch chúng, số 99 sẽ ghi đè mất số 8. Mỗi phần tử phía sau điểm chèn buộc phải dời đúng một ô, nên số lần dịch đúng bằng n − p = 3, khớp với bảng đếm.",
      "pseudo": "a ← [14, 27, 8, 35, 19]\nIN a[3]                  (lấy theo vị trí: O(1))\nCHÈN 99 VÀO a TẠI VỊ TRÍ 2   (dịch 3 phần tử sang phải)\nIN a\nTHÊM 42 VÀO CUỐI a       (dịch 0 phần tử)\nIN a\nIN ĐỘ DÀI(a)",
      "python": "a = [14, 27, 8, 35, 19]\nprint(a[3])\na.insert(2, 99)\nprint(a)\na.append(42)\nprint(a)\nprint(len(a))",
      "scratch": "Tạo danh sách [a], lần lượt thêm 14, 27, 8, 35, 19 → nói (mục thứ (4) của [a]) trong 2 giây (Scratch đếm từ 1 nên mục thứ 4 chính là a[3] = 35 của Python) → chèn (99) tại vị trí (3) của [a] → thêm (42) vào [a] → nói (độ dài của [a]) trong 2 giây.",
      "table": {
       "head": [
        "Thao tác",
        "Phần tử phải dịch",
        "Danh sách sau thao tác"
       ],
       "rows": [
        [
         "Lấy a[3]",
         "0 (tới thẳng ô 3)",
         "a[3] = 35, danh sách giữ nguyên"
        ],
        [
         "Chèn 99 vào vị trí 2",
         "3 (8, 35, 19)",
         "14, 27, 99, 8, 35, 19"
        ],
        [
         "Thêm 42 vào cuối",
         "0",
         "14, 27, 99, 8, 35, 19, 42"
        ],
        [
         "Độ dài cuối cùng",
         "—",
         "7 phần tử"
        ]
       ]
      },
      "variant": "Xóa phần tử đầu tiên của danh sách cuối cùng [14, 27, 99, 8, 35, 19, 42] phải dịch cả 6 phần tử còn lại sang trái một ô — đắt nhất trong các vị trí xóa. Muốn thường xuyên lấy phần tử ở đầu, hãy dùng hàng đợi (nút 7.3) thay vì danh sách thường."
     },
     "scenario": "Kệ sách của lớp có các ô đánh số 0, 1, 2, 3, 4. Muốn lấy cuốn ở ô số 3, em đi thẳng tới ô đó, không cần mở từng ô trước. Nhưng muốn nhét thêm một cuốn vào ô số 2, mọi cuốn từ ô 2 trở đi phải xích sang phải một ô để nhường chỗ.",
     "slug": "mang-va-danh-sach",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A dùng danh sách Python liên tục: đọc dãy số, lấy phần tử theo chỉ số, thêm/chèn/xóa và duyệt bằng vòng lặp."
      },
      {
       "bang": "D1",
       "why": "Scratch có danh sách (list) để lưu điểm các vòng chơi, tên người chơi; khối 'mục thứ ... của danh sách' cũng đếm từ 1 nên cần phân biệt với Python đếm từ 0."
      }
     ],
     "title": "Mảng và danh sách"
    },
    {
     "code": "7.2",
     "exercises": [
      {
       "hint": "Pop lấy phần tử trên cùng: 30 ra trước, rồi tới 20.",
       "level": "Dễ",
       "task": "Ngăn xếp trống, lần lượt push 10, push 20, push 30, pop, pop. Viết chương trình in hai số bị pop và phần tử còn lại ở đỉnh."
      },
      {
       "hint": "Dùng một vòng lặp pop 2 lần, sau mỗi lần in ngan_xep[-1] nếu ngăn xếp chưa trống.",
       "level": "Trung bình",
       "task": "Mô phỏng Undo cho 5 hành động tự chọn: push cả 5, hoàn tác 2 lần, in hành động ở đỉnh sau mỗi lần hoàn tác."
      },
      {
       "hint": "Pop lần đầu lấy 3, không phải 2; muốn tới 2 phải pop 3 ra trước và cất tạm nếu còn cần.",
       "level": "Nâng cao",
       "task": "Một bạn nói: 'Ngăn xếp [1, 2, 3] muốn lấy số 2 ra chỉ cần pop một lần.' Chỉ ra bạn sai và mô tả đúng dãy thao tác để lấy được số 2, kèm số lần pop tối thiểu."
      },
      {
       "hint": "Dấu ')' luôn phải khớp với dấu '(' gần nhất chưa đóng — đúng tính chất LIFO của ngăn xếp.",
       "level": "Chuyên sâu",
       "task": "Dùng ngăn xếp kiểm tra một dãy dấu ngoặc như '(()())' có cân bằng không: gặp '(' thì push, gặp ')' thì pop; cuối cùng ngăn xếp phải trống và không lúc nào pop khi đang trống. Thử với '(()' và ')(' rồi giải thích vì sao cách này đúng."
      }
     ],
     "goal": "Hiểu ngăn xếp là cấu trúc vào sau ra trước (LIFO): chỉ thêm (push) và lấy ra (pop) ở đỉnh, và đó chính là cơ chế của nút Hoàn tác (Undo).",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.1",
      "7.3",
      "4.1",
      "1.4"
     ],
     "misconception": {
      "right": "Ngăn xếp chỉ cho chạm vào đỉnh: phần tử vào sau cùng ra trước (LIFO). Muốn lấy phần tử ở giữa phải pop hết các phần tử phía trên nó trước — chính kỉ luật này làm push/pop đều tốn O(1) và Undo luôn gỡ đúng hành động gần nhất.",
      "wrong": "Hoàn tác gỡ hành động đầu tiên, hoặc muốn lấy phần tử ở giữa ngăn xếp ra cũng được như danh sách thường."
     },
     "model": "stackUndo",
     "predict": {
      "answer": 2,
      "explain": "Push A, B, C thì đỉnh là C. Pop lấy đúng C ra, đỉnh còn B. Push D đặt D lên trên cùng nên đỉnh là D. Ngăn xếp luôn chỉ chạm vào đỉnh.",
      "options": [
       "A, vì A vào đầu tiên",
       "C, vì C từng ở đỉnh",
       "D, vì D được push sau cùng và pop đã lấy C ra"
      ],
      "q": "Ngăn xếp đang trống. Lần lượt push A, push B, push C, pop một lần, rồi push D. Phần tử ở đỉnh ngăn xếp bây giờ là gì?"
     },
     "sample": {
      "formula": "Ngăn xếp LIFO (Last In, First Out — vào sau ra trước): push và pop đều chỉ chạm đỉnh nên tốn O(1). Sau n lần push và k lần pop (k ≤ n), ngăn xếp còn n − k phần tử; bài mẫu: 3 − 1 = 2.",
      "frames": [
       {
        "caption": "Chưa có hành động nào: ngăn xếp trống, chưa hoàn tác được.",
        "hi": [],
        "items": [
         "(trống)"
        ],
        "label": "Hình A — Ngăn xếp trống",
        "type": "stack"
       },
       {
        "caption": "Mỗi hành động mới chồng lên trên hành động trước. Đỉnh hiện tại là 'Tô màu'.",
        "hi": [
         1
        ],
        "items": [
         "Vẽ nhà",
         "Tô màu"
        ],
        "label": "Hình B — Push hai hành động đầu",
        "type": "stack"
       },
       {
        "caption": "'Thêm chữ' làm sau cùng nên nằm trên cùng — nó sẽ là hành động bị hoàn tác đầu tiên.",
        "hi": [
         2
        ],
        "items": [
         "Vẽ nhà",
         "Tô màu",
         "Thêm chữ"
        ],
        "label": "Hình C — Push hành động thứ ba",
        "type": "stack"
       },
       {
        "caption": "Pop lấy đúng 'Thêm chữ' ở đỉnh ra. Ngăn xếp còn 2 hành động, đỉnh mới là 'Tô màu'.",
        "hi": [
         1
        ],
        "items": [
         "Vẽ nhà",
         "Tô màu"
        ],
        "label": "Hình Z — Hoàn tác: pop đỉnh",
        "type": "stack"
       }
      ],
      "input": "push: Vẽ nhà, Tô màu, Thêm chữ; sau đó pop 1 lần",
      "output": "Thêm chữ\n['Vẽ nhà', 'Tô màu']\nTô màu",
      "problem": "Một chương trình vẽ ghi lại hành động vào ngăn xếp. Lần lượt: push 'Vẽ nhà', push 'Tô màu', push 'Thêm chữ', rồi bấm Hoàn tác một lần (pop). In hành động bị hoàn tác, ngăn xếp còn lại và hành động đang ở đỉnh.",
      "proof": "Bất biến của ngăn xếp: đỉnh luôn là hành động gần nhất chưa bị hoàn tác, vì mỗi hành động mới được đặt lên trên mọi hành động cũ và pop chỉ lấy phần tử trên cùng. Sau ba lần push, thứ tự từ đáy lên đỉnh là Vẽ nhà, Tô màu, Thêm chữ nên pop buộc phải trả về 'Thêm chữ' — không thể trả về 'Vẽ nhà' khi hai hành động kia còn chồng phía trên. Vì chỉ chạm đỉnh, push/pop không phải dịch phần tử nào, khác hẳn chèn giữa danh sách ở nút 7.1.",
      "pseudo": "ngan_xep ← []\nPUSH 'Vẽ nhà' VÀO ngan_xep\nPUSH 'Tô màu' VÀO ngan_xep\nPUSH 'Thêm chữ' VÀO ngan_xep\nda_go ← POP ngan_xep\nIN da_go\nIN ngan_xep\nIN ĐỈNH(ngan_xep)",
      "python": "ngan_xep = []\nngan_xep.append(\"Vẽ nhà\")\nngan_xep.append(\"Tô màu\")\nngan_xep.append(\"Thêm chữ\")\nda_go = ngan_xep.pop()\nprint(da_go)\nprint(ngan_xep)\nprint(ngan_xep[-1])",
      "scratch": "Tạo danh sách [ngan_xep] → thêm (Vẽ nhà), thêm (Tô màu), thêm (Thêm chữ) vào [ngan_xep] → đặt [da_go] thành (mục thứ (độ dài của [ngan_xep]) của [ngan_xep]) → xóa mục thứ (độ dài của [ngan_xep]) của [ngan_xep] → nói (da_go) trong 2 giây. (Push là thêm vào cuối danh sách, pop là lấy rồi xóa mục cuối.)",
      "table": {
       "head": [
        "Thao tác",
        "Đỉnh sau thao tác",
        "Số phần tử"
       ],
       "rows": [
        [
         "push 'Vẽ nhà'",
         "Vẽ nhà",
         "1"
        ],
        [
         "push 'Tô màu'",
         "Tô màu",
         "2"
        ],
        [
         "push 'Thêm chữ'",
         "Thêm chữ",
         "3"
        ],
        [
         "pop (Hoàn tác)",
         "Tô màu",
         "2"
        ]
       ]
      },
      "variant": "Thêm nút Làm lại (Redo): hành động vừa pop được push sang một ngăn xếp thứ hai; bấm Redo thì pop từ ngăn xếp Redo và push ngược lại. Nhưng hễ em làm một hành động mới, ngăn xếp Redo phải xóa sạch — tương lai cũ không còn hợp lệ nữa."
     },
     "scenario": "Em vẽ tranh trên máy tính: vẽ ngôi nhà, tô màu, thêm dòng chữ. Bấm Hoàn tác, dòng chữ biến mất trước — hành động làm sau cùng bị gỡ đầu tiên. Bấm Hoàn tác lần nữa mới tới lớp tô màu. Máy nhớ các hành động theo kiểu chồng đĩa: đĩa đặt lên sau cùng nằm trên cùng và được lấy xuống trước.",
     "slug": "ngan-xep",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A có dạng bài mô phỏng ngăn xếp: dãy thao tác push/pop, kiểm tra dấu ngoặc, đảo ngược dãy — chỉ cần list với append/pop."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, chồng lớp hình, lịch sử nước đi của nhân vật hay nút quay lại màn trước đều là ngăn xếp: màn hình mở sau cùng được đóng trước."
      }
     ],
     "title": "Ngăn xếp"
    },
    {
     "code": "7.3",
     "exercises": [
      {
       "hint": "Dequeue lấy phần tử đầu hàng: 'Toán'.",
       "level": "Dễ",
       "task": "Hàng in có 3 bài: 'Toán', 'Tiếng Việt', 'Tin học' gửi theo thứ tự đó. Viết chương trình in ra bài được in đầu tiên và hàng còn lại sau khi in xong bài đó."
      },
      {
       "hint": "Đếm riêng số lần dequeue; hàng cuối còn 6 − 4 + 2 = 4 bạn.",
       "level": "Trung bình",
       "task": "Mô phỏng quầy vé: 6 bạn vào hàng, phục vụ 4 bạn, rồi 2 bạn nữa vào hàng. In hàng cuối cùng và tổng số bạn đã được phục vụ."
      },
      {
       "hint": "pop(0) dịch 9 999 phần tử còn lại; popleft() dịch 0 phần tử.",
       "level": "Nâng cao",
       "task": "So sánh hai cách lấy đầu hàng bằng danh sách thường pop(0) và deque popleft() khi hàng có 10 000 người: cách nào phải dịch bao nhiêu phần tử mỗi lần lấy? Vì sao máy in thật không dùng pop(0)?"
      },
      {
       "hint": "Cả hai quầy đều chỉ dequeue từ đầu hàng, nên thứ tự ra khỏi hàng không đổi.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình mô phỏng hai quầy phục vụ chung một hàng đợi: mỗi lượt, quầy trống lấy bạn đầu hàng; in thứ tự các bạn được phục vụ và chứng minh thứ tự đó vẫn đúng FIFO dù có hai quầy."
      }
     ],
     "goal": "Hiểu hàng đợi là cấu trúc vào trước ra trước (FIFO): thêm vào cuối hàng (enqueue), lấy ra ở đầu hàng (dequeue), như xếp hàng mua vé hay hàng chờ in.",
     "grades": [
      3,
      4,
      5
     ],
     "links": [
      "7.2",
      "7.1",
      "5.2",
      "7.6"
     ],
     "misconception": {
      "right": "Ngăn xếp lấy phần tử mới nhất (LIFO), hàng đợi lấy phần tử chờ lâu nhất (FIFO) — hai đầu đối ngược nhau. Lấy đầu một danh sách thường bằng pop(0) buộc mọi phần tử còn lại dịch sang trái; hàng đợi thật (deque) lấy đầu hàng trong O(1) mà không dịch ai cả.",
      "wrong": "Hàng đợi và ngăn xếp giống nhau, đều lấy phần tử mới nhất ra trước; hoặc lấy phần tử đầu danh sách bằng pop(0) cũng nhanh như pop cuối."
     },
     "model": "queueLine",
     "predict": {
      "answer": 1,
      "explain": "Hàng đợi FIFO: Dũng vào cuối hàng thành [An, Bình, Chi, Dũng], phục vụ lấy bạn ở đầu hàng là An. Hàng còn [Bình, Chi, Dũng].",
      "options": [
       "Dũng được phục vụ vì mới đến; hàng còn [An, Bình, Chi]",
       "An được phục vụ; hàng còn [Bình, Chi, Dũng]",
       "Chi được phục vụ; hàng còn [An, Bình, Dũng]"
      ],
      "q": "Hàng đợi đang có [An, Bình, Chi] (An ở đầu hàng). Thêm Dũng vào hàng, rồi phục vụ một bạn. Ai được phục vụ và hàng còn lại thế nào?"
     },
     "sample": {
      "formula": "Hàng đợi FIFO (First In, First Out — vào trước ra trước): enqueue thêm vào cuối, dequeue lấy ở đầu, cả hai tốn O(1) với deque. Sau 5 lần enqueue và 2 lần dequeue, hàng còn 5 − 2 = 3 bạn.",
      "frames": [
       {
        "caption": "An đến đầu tiên nên đứng đầu hàng; Dũng đến sau cùng đứng cuối hàng.",
        "hi": [
         0,
         3
        ],
        "items": [
         "An",
         "Bình",
         "Chi",
         "Dũng"
        ],
        "label": "Hình A — Bốn bạn vào hàng",
        "type": "queue"
       },
       {
        "caption": "Dequeue lấy An ở đầu hàng ra. Bình tiến lên đầu hàng mà không ai phải chen lấn.",
        "hi": [
         0,
         2
        ],
        "items": [
         "Bình",
         "Chi",
         "Dũng"
        ],
        "label": "Hình B — Phục vụ bạn đầu hàng",
        "type": "queue"
       },
       {
        "caption": "Enqueue luôn thêm vào cuối hàng: Hà đứng sau Dũng dù hàng đang ngắn dần.",
        "hi": [
         0,
         3
        ],
        "items": [
         "Bình",
         "Chi",
         "Dũng",
         "Hà"
        ],
        "label": "Hình C — Hà vào cuối hàng",
        "type": "queue"
       },
       {
        "caption": "Bình được phục vụ thứ hai. Hàng còn [Chi, Dũng, Hà] đúng thứ tự đến: Chi chờ lâu nhất nên đứng đầu.",
        "hi": [
         0,
         2
        ],
        "items": [
         "Chi",
         "Dũng",
         "Hà"
        ],
        "label": "Hình Z — Phục vụ tiếp, hàng còn ba bạn",
        "type": "queue"
       }
      ],
      "input": "enqueue: An, Bình, Chi, Dũng; dequeue; enqueue Hà; dequeue",
      "output": "An\nBình\n['Chi', 'Dũng', 'Hà']",
      "problem": "Hàng chờ mua bánh lần lượt có An, Bình, Chi, Dũng vào hàng (enqueue). Phục vụ bạn đầu hàng, sau đó Hà vào hàng, rồi phục vụ tiếp một bạn nữa. In hai bạn được phục vụ và hàng còn lại.",
      "proof": "Bất biến của hàng đợi: đầu hàng luôn là người chờ lâu nhất, vì người mới chỉ được thêm vào cuối và chỉ đầu hàng mới bị lấy ra. An vào trước Bình nên An ra trước Bình; Hà vào sau Dũng nên Hà không thể vượt lên trước Dũng. Thứ tự ra khỏi hàng vì thế trùng đúng thứ tự vào hàng — đó là tính công bằng mà ngăn xếp (LIFO) không có.",
      "pseudo": "hang ← HÀNG ĐỢI RỖNG\nENQUEUE An, Bình, Chi, Dũng VÀO hang\nIN DEQUEUE(hang)      (An)\nENQUEUE Hà VÀO hang\nIN DEQUEUE(hang)      (Bình)\nIN hang",
      "python": "from collections import deque\n\nhang = deque()\nfor ten in [\"An\", \"Bình\", \"Chi\", \"Dũng\"]:\n    hang.append(ten)\nprint(hang.popleft())\nhang.append(\"Hà\")\nprint(hang.popleft())\nprint(list(hang))",
      "scratch": "Tạo danh sách [hang] → thêm lần lượt (An), (Bình), (Chi), (Dũng) → đặt [da_phuc_vu] thành (mục thứ (1) của [hang]) rồi xóa mục thứ (1) của [hang] → thêm (Hà) → lấy và xóa mục thứ (1) một lần nữa → nói (hang) trong 2 giây. (Scratch xóa mục đầu phải dịch các mục còn lại, nên hàng rất dài sẽ chậm — đúng bài học pop(0).)",
      "table": {
       "head": [
        "Thao tác",
        "Ra khỏi hàng",
        "Hàng sau thao tác (đầu → cuối)"
       ],
       "rows": [
        [
         "enqueue An, Bình, Chi, Dũng",
         "—",
         "An, Bình, Chi, Dũng"
        ],
        [
         "dequeue",
         "An",
         "Bình, Chi, Dũng"
        ],
        [
         "enqueue Hà",
         "—",
         "Bình, Chi, Dũng, Hà"
        ],
        [
         "dequeue",
         "Bình",
         "Chi, Dũng, Hà"
        ]
       ]
      },
      "variant": "Hàng đợi ưu tiên: bạn bị thương được phục vụ trước dù đến sau — mỗi người mang một mức ưu tiên và dequeue lấy mức cao nhất. Đổi lại, cấu trúc phức tạp hơn và người ưu tiên thấp có thể chờ rất lâu nếu người ưu tiên cao cứ đến mãi."
     },
     "scenario": "Giờ ra chơi, các bạn xếp hàng mua bánh: ai đến trước được phục vụ trước, bạn mới đến đứng vào cuối hàng. Máy in trong phòng Tin cũng vậy: bài gửi in trước in trước, không ai chen ngang được. Cấu trúc ghi nhớ thứ tự công bằng đó gọi là hàng đợi.",
     "slug": "hang-doi",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A có dạng mô phỏng hàng đợi: xếp hàng, phục vụ theo thứ tự, lan sóng BFS (nút 5.2) đều dùng enqueue/dequeue bằng collections.deque."
      },
      {
       "bang": "D1",
       "why": "Scratch dùng hàng đợi cho lượt chơi luân phiên, hàng chờ nhân vật xuất hiện lần lượt trong trò chơi: ai vào hàng trước ra sân trước."
      }
     ],
     "title": "Hàng đợi"
    },
    {
     "code": "7.4",
     "exercises": [
      {
       "hint": "Tổng nút = 1 + 2 + 4 = 7; cạnh = nút − 1; lá là các tệp.",
       "level": "Dễ",
       "task": "Vẽ cây thư mục lớp em gồm thư mục gốc Lớp, hai thư mục con Tổ 1 và Tổ 2, mỗi tổ có 2 tệp. Đếm số nút, số cạnh, số lá."
      },
      {
       "hint": "Mỗi lần gặp một từ điển con là một thư mục; cộng dồn như đếm tệp.",
       "level": "Trung bình",
       "task": "Sửa chương trình bài mẫu để đếm cả số thư mục (không tính gốc) bên cạnh số tệp, in cả hai số."
      },
      {
       "hint": "Gọi x là số nút trong: tổng nút x + 20, số cạnh 2x (mỗi nút trong sinh 2 cạnh) và cũng bằng x + 19.",
       "level": "Nâng cao",
       "task": "Một cây có 20 lá và mỗi nút trong (không phải lá) đều có đúng 2 con. Cây có bao nhiêu nút trong và bao nhiêu nút tất cả? Chứng minh bằng quan hệ cạnh = nút − 1."
      },
      {
       "hint": "Dung lượng thư mục = tong dung lượng mọi nút con; lá trả về dung lượng của chính nó.",
       "level": "Chuyên sâu",
       "task": "Mỗi tệp trong cây bài mẫu có dung lượng: bai1.txt 10 KB, bai2.txt 15 KB, hinh.png 200 KB, anh-lop.jpg 500 KB. Viết hàm đệ quy tính tổng dung lượng của một thư mục bất kì và in dung lượng thư mục Trường cùng từng thư mục con."
      }
     ],
     "goal": "Hiểu cây là cấu trúc phân cấp gồm nút gốc, nút con và nút lá; thư mục máy tính là một cây, và duyệt cây thăm mỗi nút đúng một lần.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.4",
      "4.1",
      "7.5",
      "7.1"
     ],
     "misconception": {
      "right": "Trong cây, mỗi nút trừ gốc có đúng một cha và không có vòng: đi từ gốc xuống lá theo một đường duy nhất. Duyệt cây (DFS hay BFS) thăm mỗi nút đúng một lần nên tốn O(n) với n nút; đồ thị tổng quát hơn mới cho phép nhiều cha và vòng (nút 7.5).",
      "wrong": "Cây cũng như đồ thị, một nút có thể có nhiều nút cha và đi vòng quanh cây được; duyệt cây sẽ thăm một số nút nhiều lần."
     },
     "model": "treeFolders",
     "predict": {
      "answer": 1,
      "explain": "Trừ nút gốc, mỗi nút có đúng một nút cha nên có đúng một cạnh nối lên cha. 10 nút thì 9 nút không phải gốc, vậy có 9 cạnh: số cạnh luôn bằng số nút trừ 1.",
      "options": [
       "10 cạnh",
       "9 cạnh",
       "19 cạnh"
      ],
      "q": "Một cái cây có 10 nút. Cây đó có bao nhiêu cạnh nối các nút với nhau?"
     },
     "sample": {
      "formula": "Cây n nút có đúng n − 1 cạnh (7 nút → 6 cạnh). Duyệt cây thăm mỗi nút một lần nên tốn O(n). Đường dẫn tới một nút dài bằng độ sâu của nút đó; chiều cao cây bài mẫu là 2 cạnh (3 tầng).",
      "frames": [
       {
        "activeEdges": [],
        "caption": "Nút gốc Trường có ba nút con: hai thư mục và một tệp. Mỗi nút con chỉ có một cha là Trường.",
        "edges": [
         [
          "root",
          "tin"
         ],
         [
          "root",
          "toan"
         ],
         [
          "root",
          "anh"
         ],
         [
          "tin",
          "b1"
         ],
         [
          "tin",
          "b2"
         ],
         [
          "toan",
          "hinh"
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "gốc: Trường",
         "Tin học",
         "Toán",
         "anh-lop.jpg"
        ],
        "label": "Hình A — Gốc và hai thư mục con",
        "nodes": [
         {
          "id": "root",
          "label": "Trường",
          "w": 130,
          "x": 310,
          "y": 40
         },
         {
          "id": "tin",
          "label": "Tin học",
          "w": 130,
          "x": 135,
          "y": 140
         },
         {
          "id": "toan",
          "label": "Toán",
          "w": 110,
          "x": 355,
          "y": 140
         },
         {
          "id": "anh",
          "label": "anh-lop.jpg",
          "w": 140,
          "x": 545,
          "y": 140
         },
         {
          "id": "b1",
          "label": "bai1.txt",
          "w": 120,
          "x": 70,
          "y": 245
         },
         {
          "id": "b2",
          "label": "bai2.txt",
          "w": 120,
          "x": 205,
          "y": 245
         },
         {
          "id": "hinh",
          "label": "hinh.png",
          "w": 120,
          "x": 355,
          "y": 245
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 300"
       },
       {
        "activeEdges": [
         [
          "root",
          "tin"
         ],
         [
          "root",
          "toan"
         ]
        ],
        "caption": "Duyệt chiều sâu đi hết một nhánh mới quay lại: thăm bai1.txt rồi bai2.txt trong Tin học.",
        "edges": [
         [
          "root",
          "tin"
         ],
         [
          "root",
          "toan"
         ],
         [
          "root",
          "anh"
         ],
         [
          "tin",
          "b1"
         ],
         [
          "tin",
          "b2"
         ],
         [
          "toan",
          "hinh"
         ]
        ],
        "hi": [
         1,
         4,
         5
        ],
        "items": [
         "Trường",
         "→ Tin học",
         "bai1.txt",
         "bai2.txt"
        ],
        "label": "Hình B — Đi sâu vào Tin học trước",
        "nodes": [
         {
          "id": "root",
          "label": "Trường",
          "w": 130,
          "x": 310,
          "y": 40
         },
         {
          "id": "tin",
          "label": "Tin học",
          "w": 130,
          "x": 135,
          "y": 140
         },
         {
          "id": "toan",
          "label": "Toán",
          "w": 110,
          "x": 355,
          "y": 140
         },
         {
          "id": "anh",
          "label": "anh-lop.jpg",
          "w": 140,
          "x": 545,
          "y": 140
         },
         {
          "id": "b1",
          "label": "bai1.txt",
          "w": 120,
          "x": 70,
          "y": 245
         },
         {
          "id": "b2",
          "label": "bai2.txt",
          "w": 120,
          "x": 205,
          "y": 245
         },
         {
          "id": "hinh",
          "label": "hinh.png",
          "w": 120,
          "x": 355,
          "y": 245
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 300"
       },
       {
        "activeEdges": [
         [
          "root",
          "toan"
         ],
         [
          "root",
          "anh"
         ]
        ],
        "caption": "Hết nhánh Tin học, thuật toán quay lui lên gốc rồi đi xuống Toán, thăm hinh.png.",
        "edges": [
         [
          "root",
          "tin"
         ],
         [
          "root",
          "toan"
         ],
         [
          "root",
          "anh"
         ],
         [
          "tin",
          "b1"
         ],
         [
          "tin",
          "b2"
         ],
         [
          "toan",
          "hinh"
         ]
        ],
        "hi": [
         2,
         6
        ],
        "items": [
         "Trường",
         "→ Toán",
         "hinh.png"
        ],
        "label": "Hình C — Quay lại, sang nhánh Toán",
        "nodes": [
         {
          "id": "root",
          "label": "Trường",
          "w": 130,
          "x": 310,
          "y": 40
         },
         {
          "id": "tin",
          "label": "Tin học",
          "w": 130,
          "x": 135,
          "y": 140
         },
         {
          "id": "toan",
          "label": "Toán",
          "w": 110,
          "x": 355,
          "y": 140
         },
         {
          "id": "anh",
          "label": "anh-lop.jpg",
          "w": 140,
          "x": 545,
          "y": 140
         },
         {
          "id": "b1",
          "label": "bai1.txt",
          "w": 120,
          "x": 70,
          "y": 245
         },
         {
          "id": "b2",
          "label": "bai2.txt",
          "w": 120,
          "x": 205,
          "y": 245
         },
         {
          "id": "hinh",
          "label": "hinh.png",
          "w": 120,
          "x": 355,
          "y": 245
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 300"
       },
       {
        "activeEdges": [],
        "caption": "Thăm anh-lop.jpg là đủ 4 tệp. Cây có 7 nút, 6 cạnh (= 7 − 1), 4 lá là 4 tệp, đường dài nhất từ gốc xuống lá là 2 cạnh.",
        "edges": [
         [
          "root",
          "tin"
         ],
         [
          "root",
          "toan"
         ],
         [
          "root",
          "anh"
         ],
         [
          "tin",
          "b1"
         ],
         [
          "tin",
          "b2"
         ],
         [
          "toan",
          "hinh"
         ]
        ],
        "hi": [
         3
        ],
        "items": [
         "anh-lop.jpg",
         "7 nút",
         "6 cạnh",
         "4 lá",
         "cao 2 cạnh"
        ],
        "label": "Hình Z — Tệp cuối và tổng kết",
        "nodes": [
         {
          "id": "root",
          "label": "Trường",
          "w": 130,
          "x": 310,
          "y": 40
         },
         {
          "id": "tin",
          "label": "Tin học",
          "w": 130,
          "x": 135,
          "y": 140
         },
         {
          "id": "toan",
          "label": "Toán",
          "w": 110,
          "x": 355,
          "y": 140
         },
         {
          "id": "anh",
          "label": "anh-lop.jpg",
          "w": 140,
          "x": 545,
          "y": 140
         },
         {
          "id": "b1",
          "label": "bai1.txt",
          "w": 120,
          "x": 70,
          "y": 245
         },
         {
          "id": "b2",
          "label": "bai2.txt",
          "w": 120,
          "x": 205,
          "y": 245
         },
         {
          "id": "hinh",
          "label": "hinh.png",
          "w": 120,
          "x": 355,
          "y": 245
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 300"
       }
      ],
      "input": "Trường/{Tin học/{bai1.txt, bai2.txt}, Toán/{hinh.png}, anh-lop.jpg}",
      "output": "Trường/Tin học/bai1.txt\nTrường/Tin học/bai2.txt\nTrường/Toán/hinh.png\nTrường/anh-lop.jpg\n4",
      "problem": "Cây thư mục: Trường chứa thư mục Tin học (bai1.txt, bai2.txt), thư mục Toán (hinh.png) và tệp anh-lop.jpg. Hãy duyệt cây theo chiều sâu (DFS), in đường dẫn của từng tệp, rồi in tổng số tệp. Đếm thêm số nút, số cạnh, số lá và chiều cao của cây.",
      "proof": "Mỗi nút trừ gốc có đúng một nút cha, tức đúng một cạnh nối lên cha; gốc không có cạnh nào phía trên. Đếm theo nút con được 7 − 1 = 6 cạnh, và mọi cạnh đều được đếm đúng một lần. Khi duyệt chiều sâu, thuật toán vào một thư mục, xử lí trọn từng nút con rồi mới quay lại, nên mỗi nút được thăm đúng một lần: 7 nút, 7 lần thăm, trong đó 4 lần thăm lá cho ra 4 đường dẫn tệp như kết quả.",
      "pseudo": "HÀM duyet(thu_muc, duong_dan):\n    so_tep ← 0\n    VỚI MỖI muc TRONG thu_muc:\n        NẾU muc LÀ THƯ MỤC THÌ\n            so_tep ← so_tep + duyet(muc, duong_dan + '/' + tên(muc))\n        CÒN LẠI\n            IN duong_dan + '/' + tên(muc)\n            so_tep ← so_tep + 1\n    TRẢ VỀ so_tep\nIN duyet(Truong, 'Trường')",
      "python": "cay = {\n    \"Tin học\": {\"bai1.txt\": None, \"bai2.txt\": None},\n    \"Toán\": {\"hinh.png\": None},\n    \"anh-lop.jpg\": None,\n}\n\ndef duyet(thu_muc, duong_dan):\n    so_tep = 0\n    for ten, con in thu_muc.items():\n        if con is None:\n            print(duong_dan + \"/\" + ten)\n            so_tep += 1\n        else:\n            so_tep += duyet(con, duong_dan + \"/\" + ten)\n    return so_tep\n\nprint(duyet(cay, \"Trường\"))",
      "scratch": "Scratch không có thư mục lồng nhau thật, nhưng mô phỏng bằng danh sách đường dẫn: tạo danh sách [duong_dan] chứa 4 đường dẫn tệp như kết quả bài mẫu → lặp qua danh sách, nói từng mục trong 1 giây → nói (độ dài của [duong_dan]) trong 2 giây. Cây thật trong máy tính chính là nơi Scratch cất các dự án của em.",
      "table": {
       "head": [
        "Thứ tự thăm (DFS)",
        "Nút",
        "Loại"
       ],
       "rows": [
        [
         "1",
         "Trường",
         "gốc (thư mục)"
        ],
        [
         "2",
         "Tin học",
         "thư mục"
        ],
        [
         "3",
         "bai1.txt",
         "lá (tệp)"
        ],
        [
         "4",
         "bai2.txt",
         "lá (tệp)"
        ],
        [
         "5",
         "Toán",
         "thư mục"
        ],
        [
         "6",
         "hinh.png",
         "lá (tệp)"
        ],
        [
         "7",
         "anh-lop.jpg",
         "lá (tệp)"
        ]
       ]
      },
      "variant": "Thêm thư mục 'Ảnh' chứa 3 ảnh vào trong Trường: cây thành 11 nút, 10 cạnh, 7 lá; chương trình duyệt không cần sửa một dòng nào vì đệ quy tự đi vào thư mục mới. Đó là sức mạnh của cấu trúc cây kết hợp đệ quy (nút 4.1)."
     },
     "scenario": "Mở máy tính, em thấy thư mục Trường chứa thư mục Tin học và Toán; trong Tin học có hai tệp bài tập, trong Toán có một bức hình, ngoài cùng còn một ảnh lớp. Mỗi thư mục là một nút, mỗi tệp là một lá. Tổ chức theo cây giúp tìm tệp bằng cách đi theo đường dẫn thay vì lục tung mọi nơi.",
     "slug": "cay-du-lieu",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A gặp cây qua thư mục lồng nhau, cây quyết định và đệ quy duyệt cấu trúc lồng nhau (danh sách trong danh sách, từ điển trong từ điển)."
      },
      {
       "bang": "M1",
       "why": "Đếm nút, cạnh, lá và chiều cao cây là bài đếm có chứng minh: cạnh = nút − 1 vì mỗi nút trừ gốc có đúng một cha."
      }
     ],
     "title": "Cây"
    },
    {
     "code": "7.5",
     "exercises": [
      {
       "hint": "Bậc của một đỉnh là độ dài danh sách hàng xóm của nó.",
       "level": "Dễ",
       "task": "Từ danh sách kề bài mẫu, in bậc của từng đỉnh và đỉnh có bậc lớn nhất."
      },
      {
       "hint": "Cạnh mới thêm một mục vào ke[C] và một mục vào ke[D]: tổng thành 14.",
       "level": "Trung bình",
       "task": "Thêm lối đi C–D vào sơ đồ trường. Cập nhật danh sách kề và ma trận kề bằng chương trình, in tổng số mục danh sách kề mới."
      },
      {
       "hint": "Danh sách kề: 2E = 4 000 mục. Ma trận: V² = 1 000 000 ô.",
       "level": "Nâng cao",
       "task": "Một đồ thị có 1 000 đỉnh và 2 000 cạnh. So sánh bộ nhớ của danh sách kề và ma trận kề; nếu mỗi ô/mục tốn 1 đơn vị, cách nào tốn gấp bao nhiêu lần cách kia?"
      },
      {
       "hint": "Cạnh có hướng u → v chỉ đóng góp một mục ở ke[u] và một ô 1 ở hàng u cột v.",
       "level": "Chuyên sâu",
       "task": "Đồ thị có hướng (đường một chiều): mỗi cạnh chỉ ghi vào danh sách của đỉnh xuất phát. Viết chương trình cất đồ thị có hướng của bài mẫu (coi mỗi lối đi là chiều từ đỉnh đứng trước tới đỉnh đứng sau), in danh sách kề và giải thích vì sao tổng số mục lúc này là E chứ không phải 2E, ma trận còn đối xứng không."
      }
     ],
     "goal": "Hiểu hai cách máy tính cất đồ thị trong bộ nhớ — danh sách kề và ma trận kề — và chọn cách lưu theo độ thưa/dày của đồ thị.",
     "grades": [
      5
     ],
     "links": [
      "5.1",
      "5.2",
      "7.4",
      "3.3"
     ],
     "misconception": {
      "right": "Ma trận tốn V² ô bất kể đồ thị thưa hay dày: 1 000 đỉnh là 1 000 000 ô dù chỉ có 2 000 cạnh. Danh sách kề tốn đúng 2E mục cho đồ thị vô hướng (mỗi cạnh ghi ở cả hai đầu) nên thắng lớn khi đồ thị thưa — như mạng bạn bè, bản đồ đường phố. Ma trận chỉ thắng khi đồ thị dày hoặc cần tra 'hai đỉnh có nối nhau không' liên tục.",
      "wrong": "Ma trận kề luôn tốt hơn vì tra cạnh nào cũng một bước, và danh sách kề chỉ cất mỗi cạnh một lần."
     },
     "model": "graphStorage",
     "predict": {
      "answer": 1,
      "explain": "Mỗi cạnh vô hướng xuất hiện trong danh sách của cả hai đầu nên danh sách kề có 2 × 6 = 12 mục. Ma trận kề là bảng 5 × 5 = 25 ô, kể cả các ô 0 của cặp đỉnh không nối nhau.",
      "options": [
       "6 mục và 25 ô",
       "12 mục và 25 ô",
       "12 mục và 12 ô"
      ],
      "q": "Đồ thị vô hướng có 5 đỉnh và 6 cạnh. Danh sách kề chứa tổng cộng bao nhiêu mục hàng xóm, và ma trận kề có bao nhiêu ô?"
     },
     "sample": {
      "formula": "Đồ thị vô hướng V đỉnh, E cạnh: danh sách kề chứa 2E mục (bài mẫu 2 × 6 = 12), ma trận kề chứa V² ô (5² = 25). Tổng bậc mọi đỉnh = 2E. Liệt kê hàng xóm của một đỉnh tốn đúng bậc của đỉnh đó với danh sách kề, nhưng phải quét cả hàng V ô với ma trận.",
      "frames": [
       {
        "activeEdges": [
         [
          "B",
          "A"
         ],
         [
          "B",
          "D"
         ],
         [
          "B",
          "E"
         ]
        ],
        "caption": "Đồ thị vô hướng: mỗi lối đi đi được cả hai chiều. B nối với A, D, E — bậc của B là 3.",
        "edges": [
         [
          "A",
          "B"
         ],
         [
          "A",
          "C"
         ],
         [
          "B",
          "D"
         ],
         [
          "C",
          "E"
         ],
         [
          "D",
          "E"
         ],
         [
          "B",
          "E"
         ]
        ],
        "hi": [
         1
        ],
        "items": [
         "A",
         "B",
         "C",
         "D",
         "E"
        ],
        "label": "Hình A — Năm đỉnh, sáu cạnh",
        "legend": "B nối A, D, E: bậc của B là 3",
        "nodes": [
         {
          "id": "A",
          "name": "Cổng",
          "x": 80,
          "y": 170
         },
         {
          "id": "B",
          "name": "Thư viện",
          "x": 245,
          "y": 65
         },
         {
          "id": "C",
          "name": "Sân",
          "x": 245,
          "y": 275
         },
         {
          "id": "D",
          "name": "Phòng Tin",
          "x": 430,
          "y": 65
         },
         {
          "id": "E",
          "name": "Căng tin",
          "x": 430,
          "y": 275
         }
        ],
        "type": "graph",
        "viewBox": "0 0 545 350"
       },
       {
        "caption": "Mỗi đỉnh giữ danh sách hàng xóm của mình. Tổng số mục là 2 + 3 + 2 + 2 + 3 = 12 = 2 × 6 cạnh.",
        "head": [
         "Đỉnh",
         "Danh sách hàng xóm"
        ],
        "hi": [
         1
        ],
        "items": [
         "A: B, C",
         "B: A, D, E",
         "C: A, E",
         "D: B, E",
         "E: C, D, B"
        ],
        "label": "Hình B — Danh sách kề của từng đỉnh",
        "rows": [
         [
          "A",
          "B, C"
         ],
         [
          "B",
          "A, D, E"
         ],
         [
          "C",
          "A, E"
         ],
         [
          "D",
          "B, E"
         ],
         [
          "E",
          "C, D, B"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Ô (hàng, cột) bằng 1 nếu hai đỉnh có cạnh nối. Ma trận đối xứng qua đường chéo vì cạnh đi hai chiều; 25 ô trong đó 13 ô là số 0.",
        "head": [
         "",
         "A",
         "B",
         "C",
         "D",
         "E"
        ],
        "hi": [
         2
        ],
        "hiCells": [
         [
          2,
          1
         ],
         [
          2,
          4
         ],
         [
          2,
          5
         ]
        ],
        "items": [
         "hàng A: 0 1 1 0 0",
         "hàng B: 1 0 0 1 1",
         "hàng C: 1 0 0 0 1",
         "hàng D: 0 1 0 0 1",
         "hàng E: 0 1 1 1 0"
        ],
        "label": "Hình C — Ma trận kề 5 × 5",
        "rows": [
         [
          "A",
          0,
          1,
          1,
          0,
          0
         ],
         [
          "B",
          1,
          0,
          0,
          1,
          1
         ],
         [
          "C",
          1,
          0,
          0,
          0,
          1
         ],
         [
          "D",
          0,
          1,
          0,
          0,
          1
         ],
         [
          "E",
          0,
          1,
          1,
          1,
          0
         ]
        ],
        "type": "matrix"
       },
       {
        "caption": "Danh sách kề thắng khi liệt kê hàng xóm và tiết kiệm bộ nhớ với đồ thị thưa; ma trận thắng khi tra một cạnh cụ thể.",
        "head": [
         "Câu hỏi",
         "Cách lưu thắng"
        ],
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         "Liệt kê hàng xóm của B: danh sách kề đọc 3 mục",
         "Hỏi C có nối D không: ma trận nhìn 1 ô",
         "Bộ nhớ: 12 mục so với 25 ô"
        ],
        "label": "Hình Z — Chọn cách lưu theo câu hỏi",
        "rows": [
         [
          "Liệt kê hàng xóm B",
          "Danh sách kề đọc 3 mục"
         ],
         [
          "C có nối D không?",
          "Ma trận nhìn 1 ô"
         ],
         [
          "Bộ nhớ",
          "12 mục so với 25 ô"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "Đỉnh: A, B, C, D, E. Cạnh: A–B, A–C, B–D, C–E, D–E, B–E",
      "output": "['A', 'D', 'E']\n12\n[0, 1, 1, 0, 0]\n[1, 0, 0, 1, 1]\n[1, 0, 0, 0, 1]\n[0, 1, 0, 0, 1]\n[0, 1, 1, 1, 0]",
      "problem": "Sơ đồ trường gồm 5 đỉnh A (cổng), B (thư viện), C (sân), D (phòng Tin), E (căng tin) và 6 lối đi hai chiều: A–B, A–C, B–D, C–E, D–E, B–E. Hãy cất đồ thị bằng danh sách kề, in các đỉnh kề với B, in tổng số mục trong danh sách kề, rồi in ma trận kề 5 × 5.",
      "proof": "Mỗi cạnh vô hướng có hai đầu, nên nó đóng góp 1 vào bậc của mỗi đầu và xuất hiện trong danh sách kề của cả hai đỉnh. Cộng bậc của 5 đỉnh: 2 + 3 + 2 + 2 + 3 = 12 = 2 × 6, đúng bằng số mục danh sách kề. Ma trận có 5 hàng × 5 cột = 25 ô; số ô 1 cũng là 12 (mỗi cạnh cho hai ô đối xứng), còn lại 13 ô 0 là bộ nhớ cất 'không có cạnh' — lãng phí điển hình của ma trận với đồ thị thưa.",
      "pseudo": "dinh ← [A, B, C, D, E]\ncanh ← [(A,B), (A,C), (B,D), (C,E), (D,E), (B,E)]\nke ← từ điển rỗng, mỗi đỉnh một danh sách trống\nVỚI MỖI (u, v) TRONG canh:\n    THÊM v VÀO ke[u]\n    THÊM u VÀO ke[v]        (cạnh hai chiều ghi cả hai đầu)\nIN ke[B]\nIN tổng độ dài các danh sách trong ke\nma_tran ← bảng 5 × 5 toàn số 0\nVỚI MỖI (u, v) TRONG canh:\n    ma_tran[u][v] ← 1;  ma_tran[v][u] ← 1\nIN từng hàng của ma_tran",
      "python": "dinh = [\"A\", \"B\", \"C\", \"D\", \"E\"]\ncanh = [(\"A\", \"B\"), (\"A\", \"C\"), (\"B\", \"D\"),\n        (\"C\", \"E\"), (\"D\", \"E\"), (\"B\", \"E\")]\nke = {d: [] for d in dinh}\nfor u, v in canh:\n    ke[u].append(v)\n    ke[v].append(u)\nprint(ke[\"B\"])\nprint(sum(len(ds) for ds in ke.values()))\nvi_tri = {d: i for i, d in enumerate(dinh)}\nma_tran = [[0] * 5 for _ in range(5)]\nfor u, v in canh:\n    ma_tran[vi_tri[u]][vi_tri[v]] = 1\n    ma_tran[vi_tri[v]][vi_tri[u]] = 1\nfor hang in ma_tran:\n    print(hang)",
      "scratch": "Tạo 5 danh sách [ke_A], [ke_B], [ke_C], [ke_D], [ke_E] → với mỗi lối đi, thêm tên đỉnh kia vào cả hai danh sách (ví dụ lối A–B: thêm (B) vào [ke_A] và thêm (A) vào [ke_B]) → nói (ke_B) trong 2 giây để thấy hàng xóm của thư viện. Ma trận trong Scratch mô phỏng bằng một danh sách 25 số 0/1, ô hàng i cột j nằm ở mục thứ i × 5 + j + 1.",
      "table": {
       "head": [
        "Đỉnh",
        "Hàng xóm (danh sách kề)",
        "Bậc"
       ],
       "rows": [
        [
         "A (cổng)",
         "B, C",
         "2"
        ],
        [
         "B (thư viện)",
         "A, D, E",
         "3"
        ],
        [
         "C (sân)",
         "A, E",
         "2"
        ],
        [
         "D (phòng Tin)",
         "B, E",
         "2"
        ],
        [
         "E (căng tin)",
         "C, D, B",
         "3"
        ],
        [
         "Tổng",
         "12 mục = 2 × 6 cạnh",
         "12"
        ]
       ]
      },
      "variant": "Thêm một đỉnh F (nhà xe) chưa nối với ai: danh sách kề chỉ thêm một danh sách trống (vẫn 12 mục), còn ma trận phình từ 25 lên 36 ô. Đồ thị càng nhiều đỉnh thưa, danh sách kề càng thắng đậm — đó là lí do mạng xã hội hàng tỉ người vẫn cất được bằng danh sách kề."
     },
     "scenario": "Sơ đồ trường có 5 điểm: cổng A, thư viện B, sân C, phòng Tin D, căng tin E, nối với nhau bằng 6 lối đi. Máy tính không vẽ được hình trong bộ nhớ; nó phải cất các kết nối thành số liệu. Cất theo danh sách hàng xóm của từng điểm, hay cất thành một bảng vuông 5 × 5? Mỗi cách nhanh chậm khác nhau tùy câu hỏi.",
     "slug": "do-thi-luu-tru",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A gặp đồ thị qua bài bản đồ, mạng kết nối: cất bằng danh sách kề (từ điển/danh sách các danh sách) rồi duyệt BFS/DFS từ đó."
      },
      {
       "bang": "M1",
       "why": "Tổng bậc bằng hai lần số cạnh và so sánh V² với 2E là bài đếm – bất đẳng thức có chứng minh rõ ràng."
      }
     ],
     "title": "Đồ thị lưu trữ"
    },
    {
     "code": "7.6",
     "exercises": [
      {
       "hint": "A miss, B miss, A hit; đệm cuối [B, A].",
       "level": "Dễ",
       "task": "Đệm dung lượng 2, dãy yêu cầu A, B, A. Mô phỏng LRU bằng tay hoặc chương trình: mấy hit, mấy miss, đệm cuối cùng chứa gì?"
      },
      {
       "hint": "Đổi số 3 thành 2 trong chương trình mẫu; để ý A bị đuổi trước khi được yêu cầu lại hay không.",
       "level": "Trung bình",
       "task": "Với dãy yêu cầu bài mẫu A, B, C, A, D, A nhưng dung lượng đệm chỉ 2, viết chương trình tính số hit, miss và tổng thời gian (hit = 1, miss = 10), so sánh với dung lượng 3."
      },
      {
       "hint": "FIFO đuổi A (vào sớm nhất) dù A vừa được dùng; yêu cầu A cuối khi đó thành miss.",
       "level": "Nâng cao",
       "task": "So sánh LRU với FIFO (đuổi món vào đệm sớm nhất, bất kể mới dùng hay chưa) trên dãy bài mẫu: hai chính sách đuổi món nào khi D tới, và tổng thời gian chênh nhau bao nhiêu?"
      },
      {
       "hint": "Dãy thứ hai mỗi món quay lại sau khi đã bị đuổi vì dung lượng nhỏ hơn số món phân biệt trong vòng lặp.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình mô phỏng đệm LRU cho dãy yêu cầu và dung lượng bất kì, in tỉ lệ trúng và thời gian trung bình. Thử dãy lặp A, B, A, B, A, B với dung lượng 2 và dãy A, B, C, D, A, B, C, D với dung lượng 3; giải thích vì sao một dãy trúng gần hết còn dãy kia trượt hết."
      }
     ],
     "goal": "Hiểu bộ nhớ đệm (cache) giữ lại dữ liệu vừa dùng để lần sau lấy nhanh hơn, phân biệt trúng đệm (hit) và trượt đệm (miss), và cách đuổi dữ liệu cũ nhất theo LRU khi đệm đầy.",
     "grades": [
      4,
      5
     ],
     "links": [
      "4.6",
      "6.6",
      "3.3",
      "3.6"
     ],
     "misconception": {
      "right": "Đệm có dung lượng giới hạn và chỉ giữ bản sao của dữ liệu gốc ở nơi khác (máy chủ, ổ đĩa): xóa đệm chỉ làm lần tải sau chậm lại, không mất dữ liệu. Khi đệm đầy, chính sách đuổi (như LRU) quyết định món nào ra đi, và tỉ lệ trúng đệm quyết định đệm có ích hay không.",
      "wrong": "Bộ nhớ đệm giữ được mọi thứ đã từng tải, và dữ liệu trong đệm là bản duy nhất nên xóa đệm là mất dữ liệu."
     },
     "model": "cacheMemory",
     "predict": {
      "answer": 1,
      "explain": "Đệm đã đầy 3 món nên phải đuổi một món để chứa D. Theo LRU (Least Recently Used — lâu không dùng nhất), B bị đuổi vì B không được dùng kể từ lâu nhất, còn A vừa được dùng nên được giữ lại.",
      "options": [
       "A, vì A mới dùng nhất",
       "B, vì B lâu không dùng nhất (LRU)",
       "Không món nào, đệm tự phình ra"
      ],
      "q": "Bộ nhớ đệm chứa tối đa 3 món, đang giữ [B, C, A] theo thứ tự từ lâu không dùng nhất tới mới dùng nhất. Yêu cầu món D tới (D chưa có trong đệm). Món nào bị đuổi ra?"
     },
     "sample": {
      "formula": "Tỉ lệ trúng h = số hit / tổng yêu cầu = 2/6 = 1/3. Thời gian trung bình mỗi yêu cầu = h × 1 + (1 − h) × 10 = 7, tổng 6 yêu cầu là 42. Đệm càng trúng nhiều, thời gian trung bình càng gần chi phí hit.",
      "frames": [
       {
        "caption": "Đệm trống nên A, B, C đều phải tải từ nguồn và được cất vào đệm. Đệm đầy 3 món, B là món lâu không dùng thứ hai, A lâu nhất.",
        "head": [
         "Yêu cầu",
         "Kết quả",
         "Đệm sau bước"
        ],
        "hi": [
         2
        ],
        "items": [
         "A: miss → [A]",
         "B: miss → [A, B]",
         "C: miss → [A, B, C]"
        ],
        "label": "Hình A — Ba yêu cầu đầu đều trượt",
        "rows": [
         [
          "A",
          "miss",
          "[A]"
         ],
         [
          "B",
          "miss",
          "[A, B]"
         ],
         [
          "C",
          "miss",
          "[A, B, C]"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "A đã có trong đệm nên lấy ngay trong 1 đơn vị thời gian. A vừa được dùng nên nhảy lên vị trí mới nhất, B thành món lâu không dùng nhất.",
        "head": [
         "Yêu cầu",
         "Kết quả",
         "Đệm sau bước"
        ],
        "hi": [
         1
        ],
        "items": [
         "A: hit!",
         "đệm: [B, C, A]",
         "thời gian: 1 thay vì 10"
        ],
        "label": "Hình B — Yêu cầu A lần nữa: trúng đệm",
        "rows": [
         [
          "A",
          "hit",
          "[B, C, A]"
         ],
         [
          "Thời gian",
          "1",
          "thay vì 10"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "D chưa có trong đệm và đệm đã đầy: B bị đuổi vì lâu không dùng nhất. D được tải về và cất vào vị trí mới nhất.",
        "head": [
         "Yêu cầu",
         "Kết quả",
         "Đệm sau bước"
        ],
        "hi": [
         1
        ],
        "items": [
         "D: miss",
         "đuổi B (LRU)",
         "đệm: [C, A, D]"
        ],
        "label": "Hình C — Yêu cầu D: trượt, đuổi B",
        "rows": [
         [
          "D",
          "miss",
          "đuổi B (LRU)"
         ],
         [
          "Đệm",
          "",
          "[C, A, D]"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "A trúng đệm lần nữa. Tổng thời gian 2 × 1 + 4 × 10 = 42, tiết kiệm 18 so với không có đệm (6 × 10 = 60).",
        "head": [
         "Yêu cầu",
         "Kết quả",
         "Đệm sau bước"
        ],
        "hi": [
         1
        ],
        "items": [
         "A: hit!",
         "đệm cuối: [C, D, A]",
         "2 hit, 4 miss",
         "tổng 42 thay vì 60"
        ],
        "label": "Hình Z — Yêu cầu A cuối: trúng, tổng kết",
        "rows": [
         [
          "A",
          "hit",
          "[C, D, A]"
         ],
         [
          "Tổng kết",
          "2 hit, 4 miss",
          "42 thay vì 60"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "Dung lượng đệm: 3; yêu cầu: A, B, C, A, D, A; hit = 1, miss = 10",
      "output": "2\n4\n['C', 'D', 'A']\n42",
      "problem": "Bộ nhớ đệm chứa tối đa 3 món, đuổi món lâu không dùng nhất (LRU) khi đầy. Lấy từ đệm tốn 1 đơn vị thời gian (hit), tải từ nguồn tốn 10 đơn vị (miss). Dãy yêu cầu lần lượt là A, B, C, A, D, A. In số lần hit, số lần miss, nội dung đệm cuối cùng (từ lâu không dùng nhất tới mới dùng nhất) và tổng thời gian.",
      "proof": "Lần theo từng yêu cầu: A, B, C trượt và lấp đầy đệm theo thứ tự [A, B, C]. Yêu cầu A trúng, A thành món mới nhất nên thứ tự thành [B, C, A] và B thành món lâu không dùng nhất. Yêu cầu D trượt, đệm đầy nên LRU đuổi đúng B, đệm thành [C, A, D]. Yêu cầu A cuối trúng, đệm thành [C, D, A]. Đếm được 2 hit và 4 miss, tổng thời gian 2 × 1 + 4 × 10 = 42, khớp với chương trình. Bất biến LRU: đệm luôn chứa các món phân biệt được dùng gần đây nhất, tối đa bằng dung lượng.",
      "pseudo": "dem ← []          (thứ tự: lâu không dùng nhất → mới dùng nhất)\nhit ← 0;  miss ← 0\nVỚI MỖI yeu_cau TRONG [A, B, C, A, D, A]:\n    NẾU yeu_cau CÓ TRONG dem THÌ\n        hit ← hit + 1\n        CHUYỂN yeu_cau LÊN CUỐI dem     (mới dùng nhất)\n    CÒN LẠI\n        miss ← miss + 1\n        NẾU dem ĐÃ CÓ 3 MÓN THÌ XÓA MÓN ĐẦU dem   (đuổi LRU)\n        THÊM yeu_cau VÀO CUỐI dem\nIN hit, miss, dem, hit × 1 + miss × 10",
      "python": "dem = []\nhit = 0\nmiss = 0\nfor yeu_cau in [\"A\", \"B\", \"C\", \"A\", \"D\", \"A\"]:\n    if yeu_cau in dem:\n        hit += 1\n        dem.remove(yeu_cau)\n        dem.append(yeu_cau)\n    else:\n        miss += 1\n        if len(dem) == 3:\n            dem.pop(0)\n        dem.append(yeu_cau)\nprint(hit)\nprint(miss)\nprint(dem)\nprint(hit * 1 + miss * 10)",
      "scratch": "Tạo danh sách [dem] → với mỗi yêu cầu trong dãy A, B, C, A, D, A: nếu [dem] chứa yêu cầu thì tăng [hit] và chuyển mục đó xuống cuối danh sách; nếu không, tăng [miss], nếu độ dài [dem] bằng 3 thì xóa mục thứ (1), rồi thêm yêu cầu vào [dem] → nói (kết hợp (hit) (kết hợp ( hit, ) (miss))) trong 2 giây.",
      "table": {
       "head": [
        "Yêu cầu",
        "Hit/Miss",
        "Đệm sau yêu cầu (cũ → mới)",
        "Thời gian"
       ],
       "rows": [
        [
         "A",
         "miss",
         "[A]",
         "10"
        ],
        [
         "B",
         "miss",
         "[A, B]",
         "10"
        ],
        [
         "C",
         "miss",
         "[A, B, C]",
         "10"
        ],
        [
         "A",
         "hit",
         "[B, C, A]",
         "1"
        ],
        [
         "D",
         "miss (đuổi B)",
         "[C, A, D]",
         "10"
        ],
        [
         "A",
         "hit",
         "[C, D, A]",
         "1"
        ],
        [
         "Tổng",
         "2 hit, 4 miss",
         "—",
         "42"
        ]
       ]
      },
      "variant": "Tăng dung lượng đệm lên 4 món với cùng dãy yêu cầu: D không còn đuổi ai, nhưng số hit vẫn là 2 vì B không được yêu cầu lại — đệm to hơn không tự sinh thêm hit. Đệm chỉ phát huy khi dữ liệu được dùng lại; dãy yêu cầu toàn món mới thì đệm to mấy cũng trượt hết."
     },
     "scenario": "Em mở lại trang web vừa xem thì trang hiện gần như tức thì, trong khi trang mới phải chờ tải. Trình duyệt đã giữ bản sao của trang cũ trong bộ nhớ đệm ngay trên máy. Đệm nhỏ nên không giữ được mọi thứ: khi đầy, nó phải đuổi món lâu không dùng nhất để nhường chỗ cho món mới.",
     "slug": "bo-nho-dem",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A gặp bộ nhớ đệm qua memo ghi nhớ kết quả (nút 4.6) và từ điển tra cứu nhanh: tính một lần, cất lại, lần sau lấy ngay."
      },
      {
       "bang": "M1",
       "why": "Tỉ lệ trúng đệm và thời gian trung bình là bài toán tỉ lệ – trung bình có trọng số: h × t_trúng + (1 − h) × t_trượt."
      }
     ],
     "title": "Bộ nhớ đệm"
    },
    {
     "code": "7.7",
     "exercises": [
      {
       "hint": "Giữ mỗi tên một lần: Mai, Nam, Lan — 3 bạn.",
       "level": "Dễ",
       "task": "Danh sách mượn sách trong tuần: Mai, Nam, Mai, Lan, Nam, Mai. Loại trùng thì có mấy bạn đã mượn sách, là những bạn nào?"
      },
      {
       "hint": "Ít nhất một môn: 18 + 15 − 9 = 24 bạn. Không thích môn nào: 32 − 24 = 8 bạn.",
       "level": "Trung bình",
       "task": "Lớp có 32 bạn, 18 bạn thích bóng đá, 15 bạn thích cờ vua, 9 bạn thích cả hai. Hỏi bao nhiêu bạn thích ít nhất một trong hai môn, bao nhiêu bạn không thích môn nào?"
      },
      {
       "hint": "A loại trùng còn 7 số, B còn 5 số, giao là {3, 5, 9} có 3 số, hợp có 7 + 5 − 3 = 9 số.",
       "level": "Nâng cao",
       "task": "Cho hai danh sách số: A = [3, 1, 4, 1, 5, 9, 2, 6, 5] và B = [5, 3, 5, 8, 9, 7]. Tìm giao, hợp và các số chỉ có trong A mà không có trong B. Kiểm tra công thức |A ∪ B| = |A| + |B| − |A ∩ B| bằng số đếm thật."
      },
      {
       "hint": "Đếm cho mỗi bạn trong hợp của ba tập xem bạn ấy thuộc mấy tập; kết quả mẫu: đúng một câu lạc bộ có 3 bạn (An, Linh, Minh), đúng hai có 4 bạn (Bình, Chi, Dũng, Khánh), cả ba có 1 bạn (Hà).",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python đọc danh sách đăng ký của ba câu lạc bộ, in số bạn tham gia đúng một câu lạc bộ, đúng hai câu lạc bộ và cả ba câu lạc bộ. Thử với dữ liệu bài mẫu cộng thêm Câu lạc bộ Bóng đá: Bình, Hà, Khánh, Minh."
      }
     ],
     "goal": "Hiểu tập hợp là bộ sưu tập không chứa phần tử trùng và không quan tâm thứ tự. Biết ba phép toán: loại trùng, hợp (ở ít nhất một trong hai tập) và giao (ở cả hai tập), cùng công thức đếm |A ∪ B| = |A| + |B| − |A ∩ B|.",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.1",
      "3.3",
      "1.2"
     ],
     "misconception": {
      "right": "Tập hợp không chứa phần tử trùng: nối hai danh sách rồi phải loại bỏ các tên xuất hiện lần thứ hai. Thứ tự cũng không quan trọng: {An, Bình} và {Bình, An} là cùng một tập hợp. Nhờ loại trùng, câu hỏi «bạn này đã có trong tập chưa?» trả lời rất nhanh và đếm số phần tử luôn đúng.",
      "wrong": "Hợp của hai tập hợp chỉ là nối hai danh sách lại với nhau, và phần tử trùng vẫn giữ nguyên."
     },
     "model": "setOps",
     "predict": {
      "answer": 1,
      "explain": "Cộng 5 + 5 = 10 sẽ đếm 3 bạn ở cả hai câu lạc bộ tới hai lần. Trừ đi một lần đếm thừa: 10 − 3 = 7 bạn khác nhau.",
      "options": [
       "10 bạn",
       "7 bạn",
       "3 bạn"
      ],
      "q": "Câu lạc bộ Tin học có 5 bạn khác nhau, Câu lạc bộ Cờ vua có 5 bạn khác nhau, trong đó 3 bạn tham gia cả hai. Tổng số bạn khác nhau tham gia ít nhất một câu lạc bộ là bao nhiêu?"
     },
     "sample": {
      "formula": "|A ∪ B| = |A| + |B| − |A ∩ B| = 5 + 5 − 3 = 7. Chỉ ở Tin học: 5 − 3 = 2 bạn (An, Bình). Chỉ ở Cờ vua: 5 − 3 = 2 bạn (Khánh, Linh). Tổng kiểm tra: 2 + 3 + 2 = 7.",
      "frames": [
       {
        "caption": "Danh sách Tin học có 6 dòng nhưng An xuất hiện hai lần. Đếm dòng sẽ ra 6, đếm bạn thật chỉ có 5.",
        "head": [
         "Câu lạc bộ",
         "Danh sách đăng ký"
        ],
        "hi": [
         0
        ],
        "items": [
         "Tin học: An, Bình, Chi, Dũng, Hà, An",
         "Cờ vua: Chi, Dũng, Khánh, Linh, Hà"
        ],
        "label": "Hình A — Hai danh sách đăng ký, một tên bị ghi hai lần",
        "rows": [
         [
          "Tin học",
          "An, Bình, Chi, Dũng, Hà, An"
         ],
         [
          "Cờ vua",
          "Chi, Dũng, Khánh, Linh, Hà"
         ]
        ],
        "type": "table"
       },
       {
        "both": [
         "Chi",
         "Dũng",
         "Hà"
        ],
        "caption": "Bỏ lần xuất hiện thứ hai của An, tập Tin học còn 5 phần tử. Tập Cờ vua vốn không trùng, có 5 phần tử.",
        "hi": [],
        "items": [
         "Tin học: {An, Bình, Chi, Dũng, Hà}",
         "Cờ vua: {Chi, Dũng, Hà, Khánh, Linh}"
        ],
        "label": "Hình B — Loại trùng: mỗi câu lạc bộ còn 5 bạn",
        "leftLabel": "Tin học",
        "leftOnly": [
         "An",
         "Bình"
        ],
        "rightLabel": "Cờ vua",
        "rightOnly": [
         "Khánh",
         "Linh"
        ],
        "type": "venn"
       },
       {
        "both": [
         "Chi",
         "Dũng",
         "Hà"
        ],
        "caption": "Chi, Dũng và Hà có mặt trong cả hai tập: giao có 3 bạn. Đây là nhóm cần chú ý khi xếp lịch sinh hoạt hai câu lạc bộ.",
        "hi": [],
        "items": [
         "Chi",
         "Dũng",
         "Hà"
        ],
        "label": "Hình C — Giao: bạn ở cả hai câu lạc bộ",
        "leftLabel": "Tin học",
        "leftOnly": [
         "An",
         "Bình"
        ],
        "rightLabel": "Cờ vua",
        "rightOnly": [
         "Khánh",
         "Linh"
        ],
        "type": "venn"
       },
       {
        "both": [
         "Chi",
         "Dũng",
         "Hà"
        ],
        "caption": "Hợp gồm 7 bạn: 2 bạn chỉ ở Tin học (An, Bình), 3 bạn ở cả hai (Chi, Dũng, Hà), 2 bạn chỉ ở Cờ vua (Khánh, Linh). Kiểm tra: 5 + 5 − 3 = 7.",
        "hi": [],
        "items": [
         "An",
         "Bình",
         "Chi",
         "Dũng",
         "Hà",
         "Khánh",
         "Linh"
        ],
        "label": "Hình Z — Hợp: 7 bạn khác nhau",
        "leftLabel": "Tin học",
        "leftOnly": [
         "An",
         "Bình"
        ],
        "rightLabel": "Cờ vua",
        "rightOnly": [
         "Khánh",
         "Linh"
        ],
        "type": "venn"
       }
      ],
      "input": "Tin học: An, Bình, Chi, Dũng, Hà, An\nCờ vua: Chi, Dũng, Khánh, Linh, Hà",
      "output": "Tin học (đã loại trùng): 5 bạn — An, Bình, Chi, Dũng, Hà\nCờ vua: 5 bạn — Chi, Dũng, Hà, Khánh, Linh\nCả hai câu lạc bộ: 3 bạn — Chi, Dũng, Hà\nÍt nhất một câu lạc bộ: 7 bạn — An, Bình, Chi, Dũng, Hà, Khánh, Linh",
      "problem": "Danh sách đăng ký Câu lạc bộ Tin học: An, Bình, Chi, Dũng, Hà, An (An ghi tên hai lần). Danh sách Câu lạc bộ Cờ vua: Chi, Dũng, Khánh, Linh, Hà. Hãy loại trùng trong từng danh sách, tìm các bạn tham gia ít nhất một câu lạc bộ (hợp), các bạn tham gia cả hai câu lạc bộ (giao), và đếm số bạn của mỗi nhóm.",
      "proof": "Khi cộng |A| + |B|, mỗi bạn ở đúng một câu lạc bộ được đếm một lần, còn mỗi bạn ở cả hai câu lạc bộ được đếm hai lần. Muốn mỗi bạn chỉ đếm một lần phải trừ đi đúng số bạn bị đếm thừa, tức |A ∩ B| = 3. Vậy số bạn khác nhau là 5 + 5 − 3 = 7, khớp với danh sách hợp liệt kê trực tiếp. Loại trùng trước khi đếm là điều kiện tiên quyết: nếu giữ nguyên 6 dòng đăng ký Tin học, công thức cho 6 + 5 − 3 = 8, sai vì An bị đếm hai lần ngay trong một tập.",
      "pseudo": "tin_hoc ← tập hợp từ danh sách đăng ký Tin học   (tự loại trùng)\nco_vua ← tập hợp từ danh sách đăng ký Cờ vua\ngiao ← các bạn có trong CẢ tin_hoc VÀ co_vua\nhop ← các bạn có trong tin_hoc HOẶC co_vua (mỗi bạn một lần)\nIN số bạn và danh sách của từng nhóm",
      "python": "dang_ky_tin = [\"An\", \"Bình\", \"Chi\", \"Dũng\", \"Hà\", \"An\"]\ndang_ky_co = [\"Chi\", \"Dũng\", \"Khánh\", \"Linh\", \"Hà\"]\ntin_hoc = set(dang_ky_tin)\nco_vua = set(dang_ky_co)\ngiao = tin_hoc & co_vua\nhop = tin_hoc | co_vua\nprint(f\"Tin học (đã loại trùng): {len(tin_hoc)} bạn — \"\n      + \", \".join(sorted(tin_hoc)))\nprint(f\"Cờ vua: {len(co_vua)} bạn — \" + \", \".join(sorted(co_vua)))\nprint(f\"Cả hai câu lạc bộ: {len(giao)} bạn — \" + \", \".join(sorted(giao)))\nprint(f\"Ít nhất một câu lạc bộ: {len(hop)} bạn — \" + \", \".join(sorted(hop)))",
      "scratch": "Scratch không có sẵn tập hợp nên ta tự làm bằng danh sách và khối «chứa». Tạo danh sách [tin_hoc] rỗng; với mỗi tên trong danh sách đăng ký, nếu [tin_hoc] chưa chứa tên đó thì mới thêm vào — An lần thứ hai bị bỏ qua. Làm tương tự cho [co_vua]. Để tìm giao: lặp qua [tin_hoc], tên nào cũng có trong [co_vua] thì thêm vào danh sách [ca_hai]. Để tìm hợp: sao chép [tin_hoc] sang [hop] rồi lặp qua [co_vua], chỉ thêm tên chưa có trong [hop]. Cuối cùng nói độ dài của [hop].",
      "table": {
       "head": [
        "Nhóm bạn",
        "Danh sách",
        "Số bạn"
       ],
       "rows": [
        [
         "Chỉ ở Tin học",
         "An, Bình",
         "2"
        ],
        [
         "Ở cả hai câu lạc bộ (giao)",
         "Chi, Dũng, Hà",
         "3"
        ],
        [
         "Chỉ ở Cờ vua",
         "Khánh, Linh",
         "2"
        ],
        [
         "Ít nhất một câu lạc bộ (hợp)",
         "An, Bình, Chi, Dũng, Hà, Khánh, Linh",
         "7"
        ],
        [
         "Kiểm tra bằng công thức",
         "5 + 5 − 3",
         "7"
        ]
       ]
      },
      "variant": "Thêm Câu lạc bộ Bóng đá với các bạn Bình, Hà, Khánh, Minh: hợp của cả ba câu lạc bộ có 8 bạn (thêm Minh), giao của cả ba chỉ còn Hà. Với ba tập, công thức đếm dài hơn vì phần bị đếm thừa chồng chéo nhiều lớp — máy tính dùng tập hợp vẫn tính đúng ngay, đó là lý do nên để máy đếm khi số nhóm tăng lên."
     },
     "scenario": "Đầu năm học, hai câu lạc bộ nhận đăng ký. Danh sách Câu lạc bộ Tin học có một bạn ghi tên hai lần, và nhiều bạn đăng ký cả hai câu lạc bộ. Thầy cần biết: mỗi câu lạc bộ thật ra có mấy bạn, tổng cộng có bao nhiêu bạn khác nhau tham gia, và những bạn nào sinh hoạt ở cả hai nơi để tránh xếp lịch trùng.",
     "slug": "tap-hop",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A dùng tập hợp để loại trùng, đếm số giá trị khác nhau và kiểm tra một giá trị đã xuất hiện chưa — trong Python là kiểu set với các phép | (hợp) và & (giao)."
      },
      {
       "bang": "M1",
       "why": "Công thức bao hàm – loại trừ |A ∪ B| = |A| + |B| − |A ∩ B| là bài đếm kinh điển của M1: cộng hai nhóm rồi trừ phần bị đếm hai lần."
      },
      {
       "bang": "D1",
       "why": "Trong trò chơi Scratch, danh sách đồ vật nhặt được phải loại trùng: chỉ thêm vật mới nếu danh sách chưa chứa vật đó — đúng ý tưởng tập hợp bằng khối «chứa»."
      }
     ],
     "title": "Tập hợp — loại trùng, hợp và giao"
    },
    {
     "code": "7.8",
     "exercises": [
      {
       "hint": "Chèn: 5 → 7 → 9 → 12. Xóa 12 nối 9 tới rỗng: 5 → 7 → 9.",
       "level": "Dễ",
       "task": "Danh sách 5 → 9 → 12. Chèn 7 sau 5 và xóa 12, ghi danh sách cuối."
      },
      {
       "hint": "Tạo ba nút nối next lần lượt, duyệt từ đầu in 3, 6, 9.",
       "level": "Trung bình",
       "task": "Viết chương trình Python dựng danh sách liên kết từ [3, 6, 9] và in các giá trị bằng cách duyệt con trỏ."
      },
      {
       "hint": "Địa chỉ nút sau bị mất vì p.next đã bị ghi đè, phần danh sách phía sau đứt khỏi đầu và không tới được nữa. Phải cho nút mới nắm nút sau trước.",
       "level": "Nâng cao",
       "task": "Chèn nút mới sai thứ tự: p.next trỏ nút mới trước khi nút mới trỏ nút sau. Điều gì xảy ra với phần còn lại của danh sách?"
      },
      {
       "hint": "Danh sách phát hợp danh sách liên kết vì chèn/xóa tại vị trí đang phát O(1) và duyệt tuần tự. Bảng điểm theo số thứ tự hợp mảng vì truy cập chỉ số O(1).",
       "level": "Chuyên sâu",
       "task": "So sánh mảng và danh sách liên kết cho hai ứng dụng: danh sách phát nhạc hay chèn/xóa giữa chừng, và bảng điểm truy cập theo số thứ tự."
      }
     ],
     "goal": "Lưu dãy bằng các nút rời rạc nối nhau bằng con trỏ next, chèn và xóa tại vị trí đã biết chỉ bằng cách nối lại con trỏ, không dịch chuyển phần tử khác.",
     "grades": [
      5
     ],
     "links": [
      "7.1",
      "7.2",
      "7.3"
     ],
     "misconception": {
      "right": "Mảng tính địa chỉ phần tử k ngay bằng chỉ số. Danh sách liên kết phải đi theo con trỏ từ đầu qua k nút: O(k). Đổi lại chèn/xóa tại nút đã biết là O(1), mảng phải dịch chuyển O(n).",
      "wrong": "Danh sách liên kết truy cập phần tử thứ k nhanh như mảng vì cùng là danh sách."
     },
     "model": "linkedList",
     "predict": {
      "answer": 0,
      "explain": "Nút mới trỏ tới nút sau vị trí chèn, nút trước trỏ tới nút mới. Hai con trỏ đổi, các nút còn lại nguyên vẹn.",
      "options": [
       "2 con trỏ: 25.next trỏ 30, 20.next trỏ 25",
       "Mọi con trỏ của danh sách",
       "1 con trỏ duy nhất"
      ],
      "q": "Danh sách 10 → 20 → 30 → 40. Chèn 25 sau 20 cần đổi mấy con trỏ next?"
     },
     "sample": {
      "formula": "Chèn/xóa tại nút đã biết: O(1) đổi con trỏ. Tìm nút theo vị trí hoặc giá trị: O(n) đi bộ. Mảng ngược lại: truy cập O(1), chèn/xóa giữa O(n) dịch chuyển.",
      "frames": [
       {
        "caption": "Đầu danh sách là 10, cuối 40 trỏ tới rỗng.",
        "hi": [
         0
        ],
        "items": [
         10,
         20,
         30,
         40
        ],
        "label": "Hình A — Bốn nút nối bằng con trỏ next",
        "labels": [
         "đầu",
         "next",
         "next",
         "cuối"
        ],
        "type": "array"
       },
       {
        "caption": "25.next trỏ 30 trước, rồi 20.next trỏ 25: danh sách thành 10, 20, 25, 30, 40.",
        "hi": [
         2
        ],
        "items": [
         10,
         20,
         25,
         30,
         40
        ],
        "label": "Hình B — Chèn 25 sau 20",
        "labels": [
         "đầu",
         "",
         "mới",
         "",
         "cuối"
        ],
        "type": "array"
       },
       {
        "caption": "25.next trỏ thẳng 40, nút 30 bị bỏ qua và thu hồi.",
        "hi": [
         2,
         3
        ],
        "items": [
         10,
         20,
         25,
         40
        ],
        "label": "Hình C — Xóa 30 bằng cách nối tắt",
        "labels": [
         "đầu",
         "",
         "nối tắt",
         "cuối"
        ],
        "type": "array"
       },
       {
        "caption": "Không nút nào khác phải dịch chuyển trong cả hai thao tác.",
        "done": [
         0,
         1,
         2,
         3
        ],
        "items": [
         10,
         20,
         25,
         40
        ],
        "label": "Hình Z — Danh sách cuối 10, 20, 25, 40",
        "type": "array"
       }
      ],
      "input": "danh_sach = 10 -> 20 -> 30 -> 40",
      "output": "Sau khi chèn 25: 10 -> 20 -> 25 -> 30 -> 40\nSau khi xóa 30: 10 -> 20 -> 25 -> 40",
      "problem": "Danh sách liên kết 10 → 20 → 30 → 40. Chèn 25 sau nút 20, rồi xóa nút 30. Ghi danh sách sau mỗi thao tác.",
      "proof": "Chèn đúng thứ tự hai con trỏ giữ danh sách không đứt: nút mới nắm nút sau trước khi nút trước buông nút sau. Xóa nối nút trước thẳng tới nút sau của nút bị xóa, phần còn lại vẫn nối liền. Danh sách cuối duyệt từ đầu cho 10, 20, 25, 40.",
      "pseudo": "CHÈN sau nút p: nút_mới.next ← p.next; p.next ← nút_mới\nXÓA sau nút p: p.next ← p.next.next",
      "python": "class Nut:\n    def __init__(self, gia_tri):\n        self.gia_tri = gia_tri\n        self.next = None\ndef in_danh_sach(dau):\n    cac_gia_tri = []\n    nut = dau\n    while nut is not None:\n        cac_gia_tri.append(str(nut.gia_tri))\n        nut = nut.next\n    return \" -> \".join(cac_gia_tri)\nn10, n20, n30, n40 = Nut(10), Nut(20), Nut(30), Nut(40)\nn10.next, n20.next, n30.next = n20, n30, n40\nn25 = Nut(25)\nn25.next = n30\nn20.next = n25\nprint(\"Sau khi chèn 25:\", in_danh_sach(n10))\nn25.next = n40\nprint(\"Sau khi xóa 30:\", in_danh_sach(n10))",
      "scratch": "khi bấm cờ xanh\nnói [Chèn nút mới: nút mới trỏ tới nút sau trước, rồi nút trước trỏ tới nút mới. Xóa là nối tắt qua nút bị xóa.]",
      "table": {
       "head": [
        "Thao tác",
        "Con trỏ đổi",
        "Danh sách sau thao tác"
       ],
       "rows": [
        [
         "Ban đầu",
         "—",
         "10 → 20 → 30 → 40"
        ],
        [
         "Chèn 25 sau 20",
         "25.next = 30; 20.next = 25",
         "10 → 20 → 25 → 30 → 40"
        ],
        [
         "Xóa 30",
         "25.next = 40",
         "10 → 20 → 25 → 40"
        ]
       ]
      },
      "variant": "Đảo ngược danh sách liên kết bằng cách lật từng con trỏ next; so với mảng khi cần chèn đầu liên tục hoặc truy cập ngẫu nhiên."
     },
     "scenario": "Đoàn tàu bốn toa 10, 20, 30, 40 nối nhau bằng móc nối. Chèn toa 25 sau toa 20: móc toa 25 vào toa 30 trước, rồi móc toa 20 vào toa 25, xong mà không toa nào khác phải di chuyển. Xóa toa 30: móc toa 25 thẳng vào toa 40. Đây là danh sách liên kết: mỗi nút giữ giá trị và con trỏ next tới nút sau; đổi lại, muốn tới toa thứ k phải đi bộ từ đầu qua từng móc nối.",
     "slug": "danh-sach-lien-ket",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Nút, con trỏ next và duyệt danh sách là cấu trúc dữ liệu Python nâng cao của Bảng A."
      },
      {
       "bang": "D1",
       "why": "Đoàn tàu toa nối móc là hình ảnh Scratch trực quan cho danh sách liên kết."
      }
     ],
     "title": "Danh sách liên kết — nút và con trỏ next"
    },
    {
     "code": "7.9",
     "exercises": [
      {
       "hint": "2 đặt cuối thành [3, 7, 4, 2], nổi qua cha 7 rồi cha 3: đống [2, 3, 4, 7].",
       "level": "Dễ",
       "task": "Đống nhỏ nhất [3, 7, 4]. Thêm phần tử 2, đống thành gì sau khi nổi lên?"
      },
      {
       "hint": "heappush từng việc, heappop lấy dần; thứ tự ra theo mức tăng dần.",
       "level": "Trung bình",
       "task": "Viết chương trình Python dùng heapq phục vụ các việc (mức, tên) tự chọn theo thứ tự khẩn."
      },
      {
       "hint": "Việc mới chỉ di chuyển dọc một đường lá–đỉnh dài bằng chiều cao cây log n, không xét mọi phần tử.",
       "level": "Nâng cao",
       "task": "Vì sao thêm và lấy việc đều O(log n) mà không phải O(n)? Liên hệ chiều cao cây đống."
      },
      {
       "hint": "Khóa là cặp (mức khẩn, số thứ tự tới tăng dần); cùng mức thì số thứ tự nhỏ hơn ra trước, đúng công bằng thứ tự tới.",
       "level": "Chuyên sâu",
       "task": "Bệnh nhân cùng mức khẩn, ai tới trước phục vụ trước. Thiết kế khóa ưu tiên bảo đảm điều đó trong heapq."
      }
     ],
     "goal": "Phục vụ việc khẩn nhất trước bằng đống nhỏ nhất: thêm việc và lấy việc ưu tiên cao nhất đều tốn O(log n), khác hàng đợi thường ai tới trước ra trước.",
     "grades": [
      5
     ],
     "links": [
      "2.8",
      "7.3",
      "5.4",
      "7.4"
     ],
     "misconception": {
      "right": "Đống chỉ sửa một đường từ lá lên đỉnh hoặc đỉnh xuống lá, O(log n) mỗi thao tác, không xếp lại toàn bộ O(n log n). Cùng cấu trúc đống với sắp xếp vun đống 2.8 nhưng bài toán là phục vụ liên tục, không phải sắp xếp một lần.",
      "wrong": "Hàng đợi ưu tiên chỉ là hàng đợi thường xếp lại toàn bộ sau mỗi lần thêm việc."
     },
     "model": "priorityQueue",
     "predict": {
      "answer": 0,
      "explain": "Sau khi lấy 1, phần tử cuối 5 lên đỉnh rồi chìm xuống nhường chỗ cho con nhỏ hơn là 2. Đỉnh mới là mức khẩn thứ hai.",
      "options": [
       "Mức 2",
       "Mức 8",
       "Mức 5"
      ],
      "q": "Đống nhỏ nhất chứa mức khẩn [1, 2, 8, 5] với đỉnh 1. Lấy việc khẩn nhất ra, việc nào lên đỉnh tiếp theo?"
     },
     "sample": {
      "formula": "Thêm và lấy đỉnh đều đi một đường dọc cây đống chiều cao log n: O(log n). Xem việc khẩn nhất O(1) ở đỉnh. Hàng đợi thường lấy theo thứ tự tới O(1) nhưng không theo mức khẩn.",
      "frames": [
       {
        "caption": "B khẩn hơn A nên nổi lên đỉnh: đống [2, 5].",
        "edges": [
         [
          "B2",
          "A5"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình A — Thêm A mức 5, B mức 2",
        "nodes": [
         {
          "id": "B2",
          "label": "B · 2",
          "w": 110,
          "x": 310,
          "y": 60
         },
         {
          "id": "A5",
          "label": "A · 5",
          "w": 110,
          "x": 310,
          "y": 170
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "C ở lá, D nổi qua A rồi qua B lên đỉnh: đống [1, 2, 8, 5].",
        "edges": [
         [
          "D1",
          "B2"
         ],
         [
          "D1",
          "C8"
         ],
         [
          "B2",
          "A5"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình B — Thêm C mức 8, D mức 1",
        "nodes": [
         {
          "id": "D1",
          "label": "D · 1",
          "w": 110,
          "x": 310,
          "y": 50
         },
         {
          "id": "B2",
          "label": "B · 2",
          "w": 110,
          "x": 180,
          "y": 150
         },
         {
          "id": "C8",
          "label": "C · 8",
          "w": 110,
          "x": 440,
          "y": 150
         },
         {
          "id": "A5",
          "label": "A · 5",
          "w": 110,
          "x": 180,
          "y": 250
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Phần tử cuối A lên đỉnh rồi chìm nhường B: đống [2, 5, 8], phục vụ B tiếp theo.",
        "edges": [
         [
          "B2",
          "A5"
         ],
         [
          "B2",
          "C8"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình C — Lấy D ra, B lên đỉnh",
        "nodes": [
         {
          "id": "B2",
          "label": "B · 2",
          "w": 110,
          "x": 310,
          "y": 60
         },
         {
          "id": "A5",
          "label": "A · 5",
          "w": 110,
          "x": 180,
          "y": 170
         },
         {
          "id": "C8",
          "label": "C · 8",
          "w": 110,
          "x": 440,
          "y": 170
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Đúng thứ tự mức khẩn tăng dần dù thứ tự tới là A, B, C, D.",
        "done": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "D · 1",
         "B · 2",
         "A · 5",
         "C · 8"
        ],
        "label": "Hình Z — Thứ tự phục vụ D, B, A, C",
        "type": "array"
       }
      ],
      "input": "them = A:5, B:2, C:8, D:1 (so nho khan hon)",
      "output": "Thứ tự phục vụ: D, B, A, C",
      "problem": "Thêm lần lượt việc A mức 5, B mức 2, C mức 8, D mức 1 vào hàng đợi ưu tiên đống nhỏ nhất, rồi lấy ra hết theo thứ tự phục vụ.",
      "proof": "Tính chất đống nhỏ nhất, cha không lớn hơn con, bảo đảm đỉnh là mức khẩn nhỏ nhất toàn bộ. Thêm việc cho nó nổi lên khôi phục tính chất; lấy đỉnh và cho phần tử cuối chìm xuống cũng vậy. Bốn lần lấy cho D, B, A, C đúng thứ tự khẩn.",
      "pseudo": "THÊM việc: đặt cuối đống, cho nổi lên khi khẩn hơn cha\nLẤY việc: lấy đỉnh, đưa phần tử cuối lên đỉnh, cho chìm xuống",
      "python": "import heapq\nhang_doi = []\nfor muc, viec in [(5, \"A\"), (2, \"B\"), (8, \"C\"), (1, \"D\")]:\n    heapq.heappush(hang_doi, (muc, viec))\nthu_tu = []\nwhile hang_doi:\n    muc, viec = heapq.heappop(hang_doi)\n    thu_tu.append(viec)\nprint(\"Thứ tự phục vụ:\", \", \".join(thu_tu))",
      "scratch": "khi bấm cờ xanh\nnói [Việc khẩn nhất luôn ở đỉnh đống; thêm việc cho nổi lên, lấy đỉnh rồi cho phần tử cuối chìm xuống.]",
      "table": {
       "head": [
        "Thao tác",
        "Đống sau thao tác (mức khẩn)",
        "Đỉnh"
       ],
       "rows": [
        [
         "Thêm A 5",
         "[5]",
         "A"
        ],
        [
         "Thêm B 2",
         "[2, 5]",
         "B"
        ],
        [
         "Thêm C 8",
         "[2, 5, 8]",
         "B"
        ],
        [
         "Thêm D 1",
         "[1, 2, 8, 5]",
         "D"
        ],
        [
         "Lấy ra",
         "[2, 5, 8]",
         "D ra, B lên đỉnh"
        ],
        [
         "Lấy ra hết",
         "[]",
         "B, A, C"
        ]
       ]
      },
      "variant": "Lập lịch in ấn theo độ ưu tiên, Dijkstra 5.4 dùng hàng đợi ưu tiên lấy đỉnh khoảng cách nhỏ nhất; so với hàng đợi thường 7.3."
     },
     "scenario": "Phòng khám tiếp nhận bệnh nhân theo mức khẩn: việc A mức 5, B mức 2, C mức 8, D mức 1, số nhỏ khẩn hơn. Hàng đợi thường phục vụ theo thứ tự tới, D khẩn nhất lại chờ cuối. Hàng đợi ưu tiên bằng đống nhỏ nhất luôn giữ việc khẩn nhất ở đỉnh: thêm việc mới cho nó nổi lên đúng chỗ, lấy đỉnh ra rồi cho phần tử cuối chìm xuống. Thứ tự phục vụ D, B, A, C đúng mức khẩn.",
     "slug": "hang-doi-uu-tien",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "heapq và khóa ưu tiên là công cụ Python Bảng A dùng trong Dijkstra và lập lịch."
      },
      {
       "bang": "M1",
       "why": "Thứ tự khẩn và công bằng khi bằng mức là lập luận thứ tự thực tế."
      }
     ],
     "title": "Hàng đợi ưu tiên — việc khẩn nhất ra trước"
    },
    {
     "code": "7.10",
     "exercises": [
      {
       "hint": "Nhóm {1,2,3}, {4,5}, {6}. Một và ba cùng gốc nên cùng nhóm.",
       "level": "Dễ",
       "task": "Sáu phần tử, hợp (1,2), (2,3), (4,5). Các nhóm cuối là gì, 1 và 3 cùng nhóm không?"
      },
      {
       "hint": "Dùng lại code bài mẫu; số nhóm là số gốc khác nhau sau khi tìm đại diện mọi phần tử.",
       "level": "Trung bình",
       "task": "Viết chương trình Python Union–Find đếm số nhóm sau các lần hợp tự chọn."
      },
      {
       "hint": "Trước: đi 4 bước lên gốc 5. Nén đường đi cho mọi nút trên đường trỏ thẳng gốc, lần tìm sau chỉ 1 bước.",
       "level": "Nâng cao",
       "task": "Nén đường đi giúp gì? Mô tả cây chuỗi dài 1→2→3→4→5 trước và sau khi tìm đại diện của 1."
      },
      {
       "hint": "Hợp theo hạng gắn cây thấp dưới cây cao, chiều cao tăng chậm log n. Nối ngược lại tạo chuỗi dài, tìm đại diện tốn O(n) mỗi lần.",
       "level": "Chuyên sâu",
       "task": "Vì sao hợp theo hạng giữ cây thấp? Điều gì xảy ra nếu luôn nối gốc cây lớn dưới gốc cây nhỏ?"
      }
     ],
     "goal": "Theo dõi các cụm phần tử rời nhau với hai thao tác hợp hai cụm và tìm đại diện của một phần tử, gần như hằng số nhờ nén đường đi và hợp theo hạng.",
     "grades": [
      5
     ],
     "links": [
      "5.7",
      "5.9",
      "7.4"
     ],
     "misconception": {
      "right": "Chỉ một con trỏ cha của gốc này trỏ sang gốc kia là hợp xong hai nhóm, không đụng tới thành viên khác. Nén đường đi và hợp theo hạng làm chi phí trung bình gần như hằng số.",
      "wrong": "Union–Find lưu danh sách thành viên của từng nhóm và cập nhật mọi thành viên khi hợp nhóm."
     },
     "model": "unionFind",
     "predict": {
      "answer": 0,
      "explain": "Hợp 2–3 nối hai cây {1,2} và {3,4} thành một; đại diện của 1 và 4 đều là gốc chung của cây đó.",
      "options": [
       "Có, tìm đại diện của 1 và 4 cho cùng một gốc",
       "Không, vì chưa hợp trực tiếp 1 với 4",
       "Phải duyệt mọi cặp đã hợp mới biết"
      ],
      "q": "Đã hợp 1–2, 3–4, 2–3. Hai bạn 1 và 4 có cùng nhóm không, kiểm tra bằng cách nào?"
     },
     "sample": {
      "formula": "Hợp theo hạng giữ cây thấp, nén đường đi làm phẳng cây khi tìm. Chi phí trung bình mỗi thao tác gần như hằng số, kí hiệu α(n) tăng cực chậm. Bài mẫu 4 lần hợp, 2 nhóm cuối.",
      "frames": [
       {
        "caption": "Mỗi phần tử tự làm đại diện của nhóm mình.",
        "items": [
         1,
         2,
         3,
         4,
         5,
         6
        ],
        "label": "Hình A — Sáu phần tử, sáu nhóm riêng",
        "labels": [
         "nhóm 1",
         "nhóm 2",
         "nhóm 3",
         "nhóm 4",
         "nhóm 5",
         "nhóm 6"
        ],
        "type": "array"
       },
       {
        "caption": "Hai cây cặp: gốc 1 chứa 2, gốc 3 chứa 4 (hợp theo hạng, gốc có thể khác tùy cài đặt).",
        "edges": [
         [
          "1",
          "2"
         ],
         [
          "3",
          "4"
         ]
        ],
        "hi": [
         0,
         2
        ],
        "label": "Hình B — Hợp 1–2 và 3–4",
        "nodes": [
         {
          "id": "1",
          "label": "1",
          "w": 70,
          "x": 180,
          "y": 60
         },
         {
          "id": "2",
          "label": "2",
          "w": 70,
          "x": 180,
          "y": 170
         },
         {
          "id": "3",
          "label": "3",
          "w": 70,
          "x": 440,
          "y": 60
         },
         {
          "id": "4",
          "label": "4",
          "w": 70,
          "x": 440,
          "y": 170
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Đại diện của 2 và 3 khác nhau nên nối hai gốc: {1,2,3,4} một nhóm.",
        "edges": [
         [
          "1",
          "2"
         ],
         [
          "1",
          "3"
         ],
         [
          "3",
          "4"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình C — Hợp 2–3 nối hai cây thành một",
        "nodes": [
         {
          "id": "1",
          "label": "1",
          "w": 70,
          "x": 310,
          "y": 45
         },
         {
          "id": "2",
          "label": "2",
          "w": 70,
          "x": 180,
          "y": 150
         },
         {
          "id": "3",
          "label": "3",
          "w": 70,
          "x": 440,
          "y": 150
         },
         {
          "id": "4",
          "label": "4",
          "w": 70,
          "x": 440,
          "y": 255
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Hợp thêm 5–6: nhóm {1,2,3,4} và {5,6}.",
        "done": [
         0,
         1
        ],
        "items": [
         "{1, 2, 3, 4}",
         "{5, 6}"
        ],
        "label": "Hình Z — Hai nhóm cuối cùng",
        "type": "array"
       }
      ],
      "input": "hop = (1,2), (3,4), (2,3), (5,6)",
      "output": "Nhóm 1: [1, 2, 3, 4]\nNhóm 2: [5, 6]\nSố nhóm: 2",
      "problem": "Sáu phần tử 1 tới 6, mỗi phần tử một nhóm. Hợp lần lượt (1,2), (3,4), (2,3), (5,6). Liệt kê các nhóm cuối cùng.",
      "proof": "Hai phần tử cùng nhóm khi và chỉ khi tìm đại diện cho cùng gốc, vì hợp chỉ nối hai cây khác gốc và không bao giờ tách cây. Sau bốn lần hợp, cây chứa 1, 2, 3, 4 và cây chứa 5, 6 là hai nhóm; không cạnh hợp nào nối hai cây này.",
      "pseudo": "cha[x] ← x cho mọi x\nTIM(x): đi theo cha tới gốc, nén đường đi\nHOP(a, b): nối gốc của a với gốc của b theo hạng",
      "python": "cha = {i: i for i in range(1, 7)}\nhang = {i: 0 for i in range(1, 7)}\ndef tim(x):\n    if cha[x] != x:\n        cha[x] = tim(cha[x])\n    return cha[x]\ndef hop(a, b):\n    ra, rb = tim(a), tim(b)\n    if ra == rb:\n        return\n    if hang[ra] < hang[rb]:\n        ra, rb = rb, ra\n    cha[rb] = ra\n    if hang[ra] == hang[rb]:\n        hang[ra] = hang[ra] + 1\nfor a, b in [(1, 2), (3, 4), (2, 3), (5, 6)]:\n    hop(a, b)\nnhom = {}\nfor i in range(1, 7):\n    nhom.setdefault(tim(i), []).append(i)\nfor i, cac_phan_tu in enumerate(nhom.values(), 1):\n    print(\"Nhóm\", str(i) + \":\", cac_phan_tu)\nprint(\"Số nhóm:\", len(nhom))",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi nhóm là một cây, gốc là đại diện. Hợp hai nhóm là nối hai gốc; tìm đại diện là đi lên gốc.]",
      "table": {
       "head": [
        "Lần hợp",
        "Đại diện hai phía",
        "Nhóm sau hợp"
       ],
       "rows": [
        [
         "(1, 2)",
         "1 và 2 khác gốc",
         "{1,2}, {3}, {4}, {5}, {6}"
        ],
        [
         "(3, 4)",
         "3 và 4 khác gốc",
         "{1,2}, {3,4}, {5}, {6}"
        ],
        [
         "(2, 3)",
         "Gốc của 2 khác gốc của 3",
         "{1,2,3,4}, {5}, {6}"
        ],
        [
         "(5, 6)",
         "5 và 6 khác gốc",
         "{1,2,3,4}, {5,6}"
        ]
       ]
      },
      "variant": "Kruskal 5.7 dùng Union–Find bỏ cạnh tạo chu trình; đếm thành phần liên thông 5.9 bằng cách hợp mọi cạnh rồi đếm gốc."
     },
     "scenario": "Sáu học sinh ban đầu mỗi bạn một nhóm. Ghép nhóm dần: hợp 1 với 2, hợp 3 với 4, hợp 2 với 3 thì cả bốn bạn 1, 2, 3, 4 thành một nhóm, hợp 5 với 6 thành nhóm còn lại. Union–Find lưu mỗi phần tử trỏ tới cha, gốc của cây là đại diện nhóm. Tìm đại diện đi theo con trỏ cha lên gốc, đồng thời nén đường đi cho các lần tìm sau nhanh hơn. Đây là cấu trúc đứng sau Kruskal 5.7 kiểm tra chu trình.",
     "slug": "union-find",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Union–Find là cấu trúc đồ thị Python nâng cao, nền của Kruskal trong Bảng A."
      },
      {
       "bang": "M1",
       "why": "Nhóm rời nhau, đại diện và hợp nhóm là quan hệ tương đương trong toán."
      }
     ],
     "title": "Union–Find — hợp các cụm rời nhau"
    },
    {
     "code": "7.11",
     "exercises": [
      {
       "hint": "BIT = [1, 3, 3, 10]. Tiền tố 3 = BIT[3] + BIT[2] = 3 + 3 = 6, đúng 1 + 2 + 3.",
       "level": "Dễ",
       "task": "BIT của dãy [1, 2, 3, 4] là gì, tổng tiền tố 3 lấy từ các ô nào?"
      },
      {
       "hint": "Dùng lại hai hàm bài mẫu; tổng đoạn l..r bằng tiền tố r trừ tiền tố l − 1.",
       "level": "Trung bình",
       "task": "Viết chương trình Python Fenwick cho dãy tự chọn, hỏi tổng đoạn và cập nhật một phần tử."
      },
      {
       "hint": "Đó là độ dài đoạn ô i chịu trách nhiệm, đoạn kết thúc tại i: ô 6 (110) giữ đoạn dài 2 là vị trí 5–6, ô 4 giữ đoạn dài 4.",
       "level": "Nâng cao",
       "task": "Bit thấp nhất của i, viết i & -i, cho biết điều gì về đoạn trách nhiệm của ô BIT[i]?"
      },
      {
       "hint": "Hỏi nhiều sửa ít: tiền tố. Sửa nhiều hỏi ít: cộng trực tiếp khi hỏi hoặc mảng thường. Cả hai nhiều: Fenwick cân bằng O(log n) mỗi thao tác.",
       "level": "Chuyên sâu",
       "task": "So sánh Fenwick, tổng tiền tố, cộng trực tiếp cho ba tình huống: hỏi nhiều sửa ít, sửa nhiều hỏi ít, cả hai đều nhiều."
      }
     ],
     "goal": "Vừa cập nhật một phần tử vừa hỏi tổng tiền tố nhanh O(log n), bằng bảng BIT mà mỗi ô chịu trách nhiệm một đoạn dài lũy thừa hai.",
     "grades": [
      5
     ],
     "links": [
      "1.10",
      "6.6",
      "7.1"
     ],
     "misconception": {
      "right": "Mỗi phần tử thuộc trách nhiệm của khoảng log n ô BIT, sửa một phần tử chỉ chạm các ô đó. Đó là điểm cân bằng: hỏi và sửa đều O(log n), tiền tố thường hỏi O(1) nhưng sửa O(n).",
      "wrong": "Fenwick chỉ là bảng tổng tiền tố viết khác đi, sửa một phần tử vẫn phải sửa mọi ô phía sau."
     },
     "model": "fenwick",
     "predict": {
      "answer": 0,
      "explain": "Ô 4 chịu trách nhiệm đoạn dài 4 kết thúc tại 4, tức toàn bộ bốn phần tử đầu: BIT[4] = 3 + 2 + 5 + 1 = 11.",
      "options": [
       "Ô BIT[4] = 11, một ô duy nhất",
       "Cộng cả bốn ô BIT đầu",
       "Ô BIT[1] + BIT[2]"
      ],
      "q": "BIT của [3, 2, 5, 1, 4] là [3, 5, 5, 11, 4] (đếm từ 1). Tổng 4 phần tử đầu lấy từ ô nào?"
     },
     "sample": {
      "formula": "Hỏi tổng tiền tố cộng khoảng log n ô BIT nhảy lùi theo bit thấp nhất; cập nhật sửa khoảng log n ô nhảy tiến. Cả hai O(log n), bộ nhớ O(n).",
      "frames": [
       {
        "caption": "a = [3, 2, 5, 1, 4], vị trí đếm từ 1.",
        "items": [
         3,
         2,
         5,
         1,
         4
        ],
        "label": "Hình A — Dãy gốc năm phần tử",
        "labels": [
         "vị trí 1",
         "vị trí 2",
         "vị trí 3",
         "vị trí 4",
         "vị trí 5"
        ],
        "type": "array"
       },
       {
        "caption": "BIT[1]=3 đoạn [1,1]; BIT[2]=5 đoạn [1,2]; BIT[3]=5 đoạn [3,3]; BIT[4]=11 đoạn [1,4]; BIT[5]=4 đoạn [5,5].",
        "hi": [
         3
        ],
        "items": [
         3,
         5,
         5,
         11,
         4
        ],
        "label": "Hình B — Bảng BIT và đoạn trách nhiệm",
        "labels": [
         "BIT1",
         "BIT2",
         "BIT3",
         "BIT4",
         "BIT5"
        ],
        "type": "array"
       },
       {
        "caption": "Vị trí 3 thuộc BIT[3] và BIT[4]: hai ô tăng thêm 2 thành 7 và 13.",
        "hi": [
         2,
         3
        ],
        "items": [
         3,
         5,
         7,
         13,
         4
        ],
        "label": "Hình C — Tăng a[3] thêm 2, sửa ô BIT chứa vị trí 3",
        "labels": [
         "BIT1",
         "BIT2",
         "BIT3",
         "BIT4",
         "BIT5"
        ],
        "type": "array"
       },
       {
        "caption": "Tổng tiền tố 4 là 13, trừ tiền tố 1 là 3: đoạn 2–4 bằng 10, đúng 2 + 7 + 1.",
        "done": [
         2
        ],
        "items": [
         13,
         3,
         10
        ],
        "label": "Hình Z — Tổng đoạn 2–4 bằng 10",
        "labels": [
         "tiền tố 4",
         "tiền tố 1",
         "đoạn 2–4"
        ],
        "type": "bars"
       }
      ],
      "input": "a = [3, 2, 5, 1, 4]",
      "output": "BIT: [3, 5, 5, 11, 4]\nTổng 4 phần tử đầu: 11\nSau khi tăng a[3] thêm 2, tổng đoạn 2-4: 10",
      "problem": "Dãy a = [3, 2, 5, 1, 4]. Dựng cây Fenwick, hỏi tổng 4 phần tử đầu, tăng a[3] thêm 2 rồi hỏi tổng đoạn vị trí 2 tới 4.",
      "proof": "Các đoạn trách nhiệm của các ô BIT được cộng khi hỏi tiền tố k ghép thành đúng đoạn [1, k] không chồng nhau, nên tổng của chúng là tổng tiền tố. Cập nhật sửa mọi ô có đoạn chứa vị trí đó, không ô nào khác chứa nó nên các tổng còn lại vẫn đúng. Kiểm chứng đoạn 2–4 sau cập nhật: 2 + 7 + 1 = 10.",
      "pseudo": "HỎI tiền tố k: tổng ← 0; LẶP k > 0: tong += BIT[k]; k -= bit thấp nhất của k\nCẬP NHẬT vị trí i thêm delta: LẶP i ≤ n: BIT[i] += delta; i += bit thấp nhất của i",
      "python": "a = [3, 2, 5, 1, 4]\nn = len(a)\nbit = [0] * (n + 1)\ndef cap_nhat(i, delta):\n    while i <= n:\n        bit[i] = bit[i] + delta\n        i = i + (i & -i)\ndef tong_tien_to(k):\n    tong = 0\n    while k > 0:\n        tong = tong + bit[k]\n        k = k - (k & -k)\n    return tong\nfor i, x in enumerate(a, 1):\n    cap_nhat(i, x)\nprint(\"BIT:\", bit[1:])\nprint(\"Tổng 4 phần tử đầu:\", tong_tien_to(4))\ncap_nhat(3, 2)\nprint(\"Sau khi tăng a[3] thêm 2, tổng đoạn 2-4:\", tong_tien_to(4) - tong_tien_to(1))",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi ô BIT giữ tổng một đoạn dài lũy thừa hai; hỏi và cập nhật đều nhảy qua khoảng log n ô.]",
      "table": {
       "head": [
        "Thao tác",
        "Ô BIT chạm tới",
        "Kết quả"
       ],
       "rows": [
        [
         "Dựng BIT",
         "BIT = [3, 5, 5, 11, 4]",
         "—"
        ],
        [
         "Hỏi tiền tố 4",
         "BIT[4] = 11",
         "11"
        ],
        [
         "Tăng a[3] thêm 2",
         "BIT[3] 5→7, BIT[4] 11→13",
         "a = [3, 2, 7, 1, 4]"
        ],
        [
         "Hỏi đoạn 2–4",
         "Tiền tố 4 trừ tiền tố 1: 13 − 3",
         "10"
        ]
       ]
      },
      "variant": "Bảng điểm cập nhật liên tục và hỏi tổng đoạn bất kì; so với tổng tiền tố 1.10 khi dữ liệu không bao giờ sửa."
     },
     "scenario": "Bảng tổng tiền tố 1.10 hỏi tổng đoạn rất nhanh nhưng sửa một số liệu là phải lập lại cả bảng. Cây Fenwick, còn gọi BIT, cân bằng cả hai: dãy [3, 2, 5, 1, 4] được lưu thành các ô BIT, ô i giữ tổng đoạn kết thúc tại i dài bằng bit thấp nhất của i. Hỏi tổng 4 phần tử đầu cộng vài ô BIT; tăng phần tử thứ ba thêm 2 chỉ sửa các ô BIT chịu trách nhiệm chứa nó. Cả hai thao tác đi qua khoảng log n ô.",
     "slug": "cay-fenwick",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "BIT với bit thấp nhất i & -i là cấu trúc nâng cao kinh điển của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Đoạn trách nhiệm lũy thừa hai và ghép đoạn không chồng nhau là lập luận nhị phân đẹp."
      }
     ],
     "title": "Cây Fenwick — cập nhật và hỏi tổng tiền tố"
    },
    {
     "code": "7.12",
     "exercises": [
      {
       "hint": "Bộ ba [(0,0,2), (2,1,6)], tiết kiệm 7 trên 9 ô.",
       "level": "Dễ",
       "task": "Ma trận 3 × 3 có ô khác không (0,0)=2, (2,1)=6. Viết dạng thưa và số ô tiết kiệm."
      },
      {
       "hint": "Duyệt mọi ô ghi bộ ba khi khác không; khôi phục đặt về tọa độ; so sánh hai ma trận bằng nhau.",
       "level": "Trung bình",
       "task": "Viết chương trình Python chuyển ma trận đầy đủ tự chọn thành dạng thưa bộ ba và khôi phục lại, kiểm tra khớp."
      },
      {
       "hint": "Bộ ba tốn 3 ô tương đương, lưu thưa lợi khi 3 × nnz < m × n, tức tỉ lệ khác không dưới khoảng một phần ba.",
       "level": "Nâng cao",
       "task": "Khi nào lưu thưa không còn lợi? Ước lượng ngưỡng tỉ lệ ô khác không nếu một bộ ba tốn gấp ba một ô thường."
      },
      {
       "hint": "Đầy đủ một triệu ô; danh sách kề lưu 6000 đầu cạnh có hướng hai chiều. Thưa thắng áp đảo khi đồ thị ít cạnh.",
       "level": "Chuyên sâu",
       "task": "Ma trận kề của đồ thị 1000 đỉnh, 3000 cạnh: so sánh lưu đầy đủ và danh sách kề dạng thưa."
      }
     ],
     "goal": "Lưu ma trận lớn mà phần lớn ô bằng không bằng danh sách các ô khác không kèm tọa độ, tiết kiệm bộ nhớ và thời gian duyệt.",
     "grades": [
      4,
      5
     ],
     "links": [
      "7.5",
      "7.1",
      "6.6"
     ],
     "misconception": {
      "right": "Ô không lưu được hiểu là đúng bằng không, không phải thiếu. Mọi phép toán cho kết quả như ma trận đầy đủ, chỉ khác cách lưu trữ.",
      "wrong": "Ma trận thưa là ma trận bị thiếu dữ liệu, kết quả tính toán sẽ sai."
     },
     "model": "sparseMatrix",
     "predict": {
      "answer": 0,
      "explain": "Lưu thưa chỉ giữ ô khác không: 5 000 bộ ba hàng–cột–giá trị. Lưu đầy đủ giữ cả triệu ô, phần lớn là số không vô ích.",
      "options": [
       "5 000 bộ ba so với 1 000 000 ô",
       "1 000 000 bộ ba",
       "500 bộ ba"
      ],
      "q": "Ma trận 1000 × 1000 chỉ có 5000 ô khác không. Lưu thưa cần bao nhiêu bộ ba, so với lưu đầy đủ bao nhiêu ô?"
     },
     "sample": {
      "formula": "Lưu thưa tốn bộ nhớ tỉ lệ số ô khác không nnz thay vì m × n. Duyệt mọi ô có dữ liệu tốn O(nnz). Đánh đổi: truy cập một ô tùy ý cần tìm trong danh sách bộ ba, chậm hơn mảng hai chiều O(1) nếu không sắp xếp và lập chỉ mục.",
      "frames": [
       {
        "caption": "Mười hai ô không chiếm chỗ mà không mang thông tin.",
        "head": [
         "Hàng \\ Cột",
         "0",
         "1",
         "2",
         "3"
        ],
        "hiCells": [
         [
          0,
          2
         ],
         [
          1,
          4
         ],
         [
          2,
          1
         ],
         [
          3,
          3
         ]
        ],
        "items": [
         [
          "0",
          "0",
          "5",
          "0",
          "0"
         ],
         [
          "1",
          "0",
          "0",
          "0",
          "7"
         ],
         [
          "2",
          "3",
          "0",
          "0",
          "0"
         ],
         [
          "3",
          "0",
          "0",
          "9",
          "0"
         ]
        ],
        "label": "Hình A — Ma trận đầy đủ 16 ô, chỉ 4 ô có dữ liệu",
        "rows": [
         [
          "0",
          "0",
          "5",
          "0",
          "0"
         ],
         [
          "1",
          "0",
          "0",
          "0",
          "7"
         ],
         [
          "2",
          "3",
          "0",
          "0",
          "0"
         ],
         [
          "3",
          "0",
          "0",
          "9",
          "0"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Mỗi ô khác không thành một bộ ba; ô vắng mặt hiểu là không.",
        "head": [
         "Hàng",
         "Cột",
         "Giá trị"
        ],
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         [
          "0",
          "1",
          "5"
         ],
         [
          "1",
          "3",
          "7"
         ],
         [
          "2",
          "0",
          "3"
         ],
         [
          "3",
          "2",
          "9"
         ]
        ],
        "label": "Hình B — Dạng thưa: bốn bộ ba hàng, cột, giá trị",
        "rows": [
         [
          "0",
          "1",
          "5"
         ],
         [
          "1",
          "3",
          "7"
         ],
         [
          "2",
          "0",
          "3"
         ],
         [
          "3",
          "2",
          "9"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Tiết kiệm 12 trên 16 ô, tức 75 phần trăm ở ví dụ nhỏ này.",
        "done": [
         1
        ],
        "items": [
         16,
         4
        ],
        "label": "Hình C — Bộ nhớ: 4 bộ ba thay 16 ô",
        "labels": [
         "lưu đầy đủ",
         "lưu thưa"
        ],
        "type": "bars"
       },
       {
        "caption": "Đặt từng bộ ba về đúng tọa độ, phần còn lại điền không: khớp ma trận ban đầu.",
        "head": [
         "Hàng \\ Cột",
         "0",
         "1",
         "2",
         "3"
        ],
        "hiCells": [
         [
          0,
          2
         ],
         [
          1,
          4
         ],
         [
          2,
          1
         ],
         [
          3,
          3
         ]
        ],
        "items": [
         [
          "0",
          "0",
          "5",
          "0",
          "0"
         ],
         [
          "1",
          "0",
          "0",
          "0",
          "7"
         ],
         [
          "2",
          "3",
          "0",
          "0",
          "0"
         ],
         [
          "3",
          "0",
          "0",
          "9",
          "0"
         ]
        ],
        "label": "Hình Z — Khôi phục đúng ma trận gốc",
        "rows": [
         [
          "0",
          "0",
          "5",
          "0",
          "0"
         ],
         [
          "1",
          "0",
          "0",
          "0",
          "7"
         ],
         [
          "2",
          "3",
          "0",
          "0",
          "0"
         ],
         [
          "3",
          "0",
          "0",
          "9",
          "0"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "o_khac_khong = (0,1,5), (1,3,7), (2,0,3), (3,2,9)",
      "output": "Dạng thưa: [(0, 1, 5), (1, 3, 7), (2, 0, 3), (3, 2, 9)]\nMa trận đầy đủ:\n[0, 5, 0, 0]\n[0, 0, 0, 7]\n[3, 0, 0, 0]\n[0, 0, 9, 0]\nÔ tiết kiệm: 12 trên 16",
      "problem": "Ma trận 4 × 4 có các ô khác không (0,1)=5, (1,3)=7, (2,0)=3, (3,2)=9. Lưu dạng thưa bộ ba, khôi phục ma trận đầy đủ và đếm ô tiết kiệm.",
      "proof": "Khôi phục đặt mỗi bộ ba về tọa độ của nó và điền không cho phần còn lại cho đúng ma trận gốc, vì mọi ô khác không đều có mặt trong danh sách và ô không có mặt vốn bằng không. Bốn bộ ba thay mười sáu ô, tiết kiệm mười hai ô.",
      "pseudo": "LƯU: LẶP QUA mọi ô, ô khác không thì ghi (hàng, cột, giá trị)\nKHÔI PHỤC: tạo ma trận không, đặt từng bộ ba về tọa độ",
      "python": "bo_ba = [(0, 1, 5), (1, 3, 7), (2, 0, 3), (3, 2, 9)]\nprint(\"Dạng thưa:\", bo_ba)\nma_tran = [[0] * 4 for _ in range(4)]\nfor hang, cột, gia_tri in bo_ba:\n    ma_tran[hang][cột] = gia_tri\nprint(\"Ma trận đầy đủ:\")\nfor hang in ma_tran:\n    print(hang)\nprint(\"Ô tiết kiệm:\", 16 - len(bo_ba), \"trên 16\")",
      "scratch": "khi bấm cờ xanh\nnói [Chỉ lưu ô khác không kèm tọa độ hàng cột; ô không có trong danh sách hiểu là bằng không.]",
      "table": {
       "head": [
        "Cách lưu",
        "Số mục lưu",
        "Truy cập một ô",
        "Duyệt ô có dữ liệu"
       ],
       "rows": [
        [
         "Đầy đủ 4 × 4",
         "16 ô",
         "O(1) theo chỉ số",
         "16 ô kể cả số không"
        ],
        [
         "Thưa bộ ba",
         "4 bộ ba",
         "Tìm trong danh sách",
         "4 bộ ba"
        ],
        [
         "Tiết kiệm",
         "12 ô (75%)",
         "Chậm hơn",
         "Nhanh hơn khi rất thưa"
        ]
       ]
      },
      "variant": "Đồ thị ít cạnh lưu bằng danh sách kề 7.5 chính là dạng thưa của ma trận kề; bảng điểm môn tự chọn của toàn trường cũng vậy."
     },
     "scenario": "Bảng điểm danh 4 × 4 chỉ có bốn ô có dữ liệu: (0,1) = 5, (1,3) = 7, (2,0) = 3, (3,2) = 9, mười hai ô còn lại bằng không. Lưu cả 16 ô là lãng phí; ma trận thưa chỉ lưu bốn bộ ba hàng, cột, giá trị. Ma trận thật trong đời, như bảng học sinh × môn học tự chọn hay đồ thị ít cạnh, phần lớn là số không, lưu thưa tiết kiệm hàng chục tới hàng nghìn lần.",
     "slug": "ma-tran-thua",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bộ ba tọa độ và khôi phục ma trận là bài Python rèn mảng hai chiều của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Tỉ lệ tiết kiệm và ngưỡng một phần ba là toán tỉ lệ trong cấu trúc dữ liệu."
      }
     ],
     "title": "Ma trận thưa — chỉ lưu ô khác không"
    }
   ],
   "slug": "cau-truc-du-lieu",
   "status": "sau",
   "tag": "Cách cất giữ quyết định tốc độ"
  },
  {
   "color": "#65a30d",
   "desc": "Gợi ý nội dung, nén dữ liệu, mã hóa, Hamming sửa lỗi, định vị GPS, lọc thư rác Bayes, băm mật mã và cây quyết định: hiểu để làm chủ công nghệ.",
   "id": 8,
   "name": "Thuật toán quanh ta",
   "nodes": [
    {
     "code": "8.1",
     "exercises": [
      {
       "hint": "Cộng hai trọng số của từng mục: 3 + 2, 2 + 1, 3 + 1.",
       "level": "Dễ",
       "task": "Hồ sơ sở thích: nhạc 2, vẽ 3, thể thao 1. Tính điểm cho ba mục: Vẽ cùng nhạc (vẽ, nhạc), Nhạc thể thao (nhạc, thể thao), Vẽ thể thao (vẽ, thể thao) và xếp thứ tự gợi ý."
      },
      {
       "hint": "Điểm mới là 3 + 0 = 3; nhớ quy tắc bằng điểm giữ thứ tự gốc, mục mới đứng cuối danh sách.",
       "level": "Trung bình",
       "task": "Thêm mục thứ tư vào bài mẫu: Robot nấu ăn (robot, nấu ăn). Tính điểm, chèn vào thứ tự gợi ý và cho biết ba gợi ý đầu tiên có đổi không."
      },
      {
       "hint": "Nghĩ về vòng phản hồi: xem robot → trọng số robot tăng → gợi ý thêm robot. Cách phá: tự tìm chủ đề mới, hỏi thầy cô hoặc bạn bè, kiểm tra nguồn.",
       "level": "Nâng cao",
       "task": "Một bạn chỉ xem video robot được gợi ý, không bao giờ tự tìm chủ đề khác. Sau một tháng, hồ sơ sở thích và danh sách gợi ý của bạn ấy sẽ thay đổi thế nào? Nêu một cách tự phá vòng lặp đó mà vẫn an toàn."
      },
      {
       "hint": "Điểm của một mục là tổng trọng số mọi chủ đề của nó; chủ đề chưa có trong hồ sơ tính 0 điểm bằng so_thich.get(chu_de, 0).",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nhận hồ sơ sở thích và danh sách mục (mỗi mục có thể có 1, 2 hoặc 3 chủ đề), chấm điểm bằng vòng lặp, sắp xếp giảm dần và in 3 gợi ý đầu. Thử với dữ liệu bài mẫu và kiểm tra kết quả khớp."
      }
     ],
     "goal": "Hiểu gợi ý là bài toán chấm điểm và sắp xếp: hồ sơ sở thích cho mỗi chủ đề một trọng số, điểm của một mục bằng tổng trọng số các chủ đề của mục đó, mục điểm cao nhất được gợi ý trước.",
     "grades": [
      4,
      5
     ],
     "links": [
      "2.1",
      "8.5",
      "8.6"
     ],
     "misconception": {
      "right": "Ứng dụng chỉ đoán từ dấu hiệu quá khứ: chủ đề em đã xem, đã bấm thích. Đoán có thể sai, và nếu em chỉ xem nội dung được gợi ý, hồ sơ sở thích càng hẹp lại — thỉnh thoảng hãy tự tìm chủ đề mới và kiểm tra nguồn trước khi tin.",
      "wrong": "Ứng dụng biết chắc em thích gì và mục được gợi ý đầu tiên luôn là mục hay nhất, đúng nhất."
     },
     "model": "recommender",
     "predict": {
      "answer": 1,
      "explain": "Robot vẽ tranh được 3 + 2 = 5 điểm, cao hơn Khám phá robot 3 + 1 = 4 và Robot đá bóng 3 + 0 = 3. Mục khớp với hai chủ đề em thích nhất đứng đầu.",
      "options": [
       "Khám phá robot (robot + khoa học)",
       "Robot vẽ tranh (robot + vẽ)",
       "Robot đá bóng (robot + thể thao)"
      ],
      "q": "Hồ sơ sở thích: robot 3 điểm, vẽ 2 điểm, khoa học 1 điểm, thể thao 0 điểm. Mục nào được gợi ý đầu tiên?"
     },
     "sample": {
      "formula": "điểm(muc) = so_thich[chu_de_1] + so_thich[chu_de_2]. Ví dụ Robot vẽ tranh: 3 + 2 = 5; Khám phá robot: 3 + 1 = 4; Robot đá bóng: 3 + 0 = 3. Gợi ý = sắp xếp giảm dần theo điểm rồi lấy 3 mục đầu.",
      "frames": [
       {
        "caption": "Mỗi chủ đề có một trọng số: chủ đề em chọn nhiều lần trong quá khứ được điểm cao hơn. Đây là dữ liệu vào của thuật toán gợi ý.",
        "head": [
         "Chủ đề",
         "Điểm sở thích"
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         "robot: 3",
         "vẽ: 2",
         "khoa học: 1",
         "thiên nhiên: 1",
         "thể thao: 0",
         "nấu ăn: 0",
         "gia đình: 0"
        ],
        "label": "Hình A — Hồ sơ sở thích",
        "rows": [
         [
          "robot",
          3
         ],
         [
          "vẽ",
          2
         ],
         [
          "khoa học",
          1
         ],
         [
          "thiên nhiên",
          1
         ],
         [
          "thể thao",
          0
         ],
         [
          "nấu ăn",
          0
         ],
         [
          "gia đình",
          0
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Điểm từng video theo thứ tự gốc: Robot vẽ tranh 5, Robot đá bóng 3, Bếp vui 0, Vẽ thiên nhiên 3, Khám phá robot 4. Đã xét đủ 5 mục, mỗi mục cộng 2 trọng số.",
        "hi": [
         0
        ],
        "items": [
         5,
         3,
         0,
         3,
         4
        ],
        "label": "Hình B — Chấm điểm 5 video",
        "labels": [
         "Robot vẽ",
         "Robot bóng",
         "Bếp vui",
         "Khám phá",
         "Thiên nhiên"
        ],
        "type": "bars"
       },
       {
        "caption": "Sắp xếp điểm từ cao xuống thấp: 5, 4, 3, 3, 0. Hai mục cùng 3 điểm giữ thứ tự gốc nên Robot đá bóng đứng trước Vẽ thiên nhiên.",
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         5,
         4,
         3,
         3,
         0
        ],
        "label": "Hình C — Sắp xếp giảm dần",
        "labels": [
         "5",
         "4",
         "3",
         "3",
         "0"
        ],
        "type": "bars"
       },
       {
        "caption": "Ba mục điểm cao nhất được đưa lên đầu trang. Vẽ thiên nhiên cũng 3 điểm nhưng xếp thứ tư vì đứng sau trong danh sách gốc.",
        "head": [
         "Hạng",
         "Video",
         "Điểm"
        ],
        "hi": [
         0
        ],
        "items": [
         "1. Robot vẽ tranh: 5",
         "2. Khám phá robot: 4",
         "3. Robot đá bóng: 3"
        ],
        "label": "Hình Z — Ba gợi ý đầu tiên",
        "rows": [
         [
          1,
          "Robot vẽ tranh",
          5
         ],
         [
          2,
          "Khám phá robot",
          4
         ],
         [
          3,
          "Robot đá bóng",
          3
         ]
        ],
        "type": "table"
       }
      ],
      "input": "so_thich = {robot: 3, ve: 2, khoa hoc: 1, thien nhien: 1, the thao: 0, nau an: 0, gia dinh: 0}; 5 video, mỗi video 2 chủ đề",
      "output": "Robot vẽ tranh: 5\nKhám phá robot: 4\nRobot đá bóng: 3",
      "problem": "Hồ sơ sở thích của một bạn: robot 3 điểm, vẽ 2 điểm, khoa học 1 điểm, thiên nhiên 1 điểm, thể thao 0, nấu ăn 0, gia đình 0. Năm video mới có hai chủ đề: Robot vẽ tranh (robot, vẽ), Robot đá bóng (robot, thể thao), Bếp vui (nấu ăn, gia đình), Vẽ thiên nhiên (vẽ, thiên nhiên), Khám phá robot (robot, khoa học). Chấm điểm từng video và gợi ý 3 video đầu tiên; nếu bằng điểm, giữ thứ tự gốc trong danh sách.",
      "proof": "Thuật toán xét cả 5 mục nên không bỏ sót mục nào: điểm lần lượt là 5, 3, 0, 3, 4. Điểm lớn nhất là 5 (Robot vẽ tranh), lớn thứ hai là 4 (Khám phá robot). Hai mục cùng 3 điểm được giữ thứ tự gốc theo quy tắc đã nêu, nên vị trí thứ ba thuộc Robot đá bóng. Lưu ý: chứng minh này chỉ khẳng định thứ tự đúng theo công thức chấm điểm, không khẳng định bạn ấy thật sự thích video đó nhất — hồ sơ sở thích có thể đã cũ hoặc chưa đầy đủ.",
      "pseudo": "ĐỌC so_thich và danh sách muc (tên, chủ đề 1, chủ đề 2)\nVỚI MỖI muc:\n    điểm[muc] ← so_thich[chủ đề 1] + so_thich[chủ đề 2]\nSẮP XẾP muc theo điểm giảm dần (bằng điểm giữ thứ tự gốc)\nIN 3 muc đầu tiên kèm điểm",
      "python": "so_thich = {\"robot\": 3, \"ve\": 2, \"khoa hoc\": 1, \"thien nhien\": 1,\n            \"the thao\": 0, \"nau an\": 0, \"gia dinh\": 0}\nmuc = [(\"Robot vẽ tranh\", \"robot\", \"ve\"),\n       (\"Robot đá bóng\", \"robot\", \"the thao\"),\n       (\"Bếp vui\", \"nau an\", \"gia dinh\"),\n       (\"Vẽ thiên nhiên\", \"ve\", \"thien nhien\"),\n       (\"Khám phá robot\", \"robot\", \"khoa hoc\")]\nđiểm = [(ten, so_thich[a] + so_thich[b]) for ten, a, b in muc]\nđiểm.sort(key=lambda x: -x[1])\nfor ten, d in điểm[:3]:\n    print(f\"{ten}: {d}\")",
      "scratch": "Khi bấm cờ xanh → tạo các biến [robot]=3, [ve]=2, [khoa_hoc]=1, [thien_nhien]=1, [the_thao]=0, [nau_an]=0, [gia_dinh]=0 → đặt [điểm_robot_ve] thành ((robot)+(ve)) → đặt [điểm_kham_pha] thành ((robot)+(khoa_hoc)) → đặt [điểm_da_bong] thành ((robot)+(the_thao)) → đặt [điểm_ve_thien_nhien] thành ((ve)+(thien_nhien)) → đặt [điểm_bep_vui] thành ((nau_an)+(gia_dinh)) → nói (kết hợp [Gợi ý 1: Robot vẽ tranh ] (điểm_robot_ve)) trong 2 giây. Nâng cao: đưa tên và điểm vào hai danh sách rồi sắp xếp giảm dần bằng vòng lặp đổi chỗ.",
      "table": {
       "head": [
        "Video",
        "Chủ đề",
        "Phép tính",
        "Điểm"
       ],
       "rows": [
        [
         "Robot vẽ tranh",
         "robot + vẽ",
         "3 + 2",
         "5"
        ],
        [
         "Robot đá bóng",
         "robot + thể thao",
         "3 + 0",
         "3"
        ],
        [
         "Bếp vui",
         "nấu ăn + gia đình",
         "0 + 0",
         "0"
        ],
        [
         "Vẽ thiên nhiên",
         "vẽ + thiên nhiên",
         "2 + 1",
         "3"
        ],
        [
         "Khám phá robot",
         "robot + khoa học",
         "3 + 1",
         "4"
        ],
        [
         "Gợi ý 3 mục đầu",
         "sắp xếp giảm dần",
         "5 ≥ 4 ≥ 3",
         "Robot vẽ tranh, Khám phá robot, Robot đá bóng"
        ]
       ]
      },
      "variant": "Tuần này bạn ấy xem nhiều video thể thao nên trọng số thể thao tăng từ 0 lên 2. Robot đá bóng thành 3 + 2 = 5 điểm, bằng Robot vẽ tranh; giữ thứ tự gốc thì ba gợi ý thành Robot vẽ tranh, Robot đá bóng, Khám phá robot. Chỉ một trọng số đổi, thứ tự gợi ý đã đổi theo — đó là vòng phản hồi: xem gì nhiều, máy gợi ý thêm thứ đó."
     },
     "scenario": "Mở ứng dụng học tập, em thấy ngay vài video đúng chủ đề mình hay xem. Ứng dụng không đọc được suy nghĩ: nó ghi lại những chủ đề em đã chọn trước đây, chấm điểm từng nội dung mới theo mức khớp với sở thích đó, rồi đưa điểm cao lên trước. Hiểu cách chấm điểm, em sẽ biết vì sao mình chỉ thấy một kiểu nội dung và khi nào nên tự tìm chủ đề mới.",
     "slug": "goi-y-noi-dung",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A thường yêu cầu chấm điểm từng phần tử rồi sắp xếp giảm dần bằng Python — đúng hai bước cốt lõi của thuật toán gợi ý."
      },
      {
       "bang": "M1",
       "why": "Bài tư duy về trọng số và thứ tự ưu tiên: đổi một trọng số, thứ tự kết quả đổi theo."
      }
     ],
     "title": "Gợi ý nội dung"
    },
    {
     "code": "8.2",
     "exercises": [
      {
       "hint": "Đếm từng lượt: 3 chữ B, 5 chữ A, 2 chữ C.",
       "level": "Dễ",
       "task": "Nén chuỗi BBBAAAAACC bằng RLE và cho biết độ dài trước, sau khi nén."
      },
      {
       "hint": "Viết lại từng kí tự đủ số lần; X ở đầu và X ở cuối không kề nhau trong chuỗi gốc.",
       "level": "Trung bình",
       "task": "Giải nén bản nén 4X2Y1Z3X thành chuỗi gốc. Vì sao X xuất hiện hai lần trong bản nén mà không gộp thành 7X?"
      },
      {
       "hint": "Ba lượt dài cho bản nén rất ngắn; xen kẽ thì mỗi lượt dài 1 và bản nén phình ra.",
       "level": "Nâng cao",
       "task": "Một hàng điểm ảnh của bầu trời là 20 điểm xanh, 5 điểm trắng, 20 điểm xanh. Nén RLE hàng này được gì và tiết kiệm bao nhiêu? Nếu hàng là các điểm xanh, trắng xen kẽ nhau thì sao?"
      },
      {
       "hint": "Khi giải nén, đọc liên tiếp các chữ số để lấy số lượng rồi mới đọc kí tự; khi nén, số lượng có thể có hai chữ số.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nén và giải nén RLE cho chuỗi bất kì chỉ gồm chữ cái, kể cả lượt dài từ 10 kí tự trở lên (ví dụ 12 chữ A ghi thành 12A). Kiểm tra giải nén luôn khôi phục đúng chuỗi gốc với vài chuỗi tự chọn."
      }
     ],
     "goal": "Hiểu nén RLE (Run-Length Encoding): quét chuỗi, đếm mỗi lượt kí tự giống nhau liên tiếp và ghi thành cặp số lượng + kí tự; giải nén là viết lại kí tự đủ số lần, khôi phục đúng chuỗi gốc.",
     "grades": [
      4,
      5
     ],
     "links": [
      "1.3",
      "3.5",
      "8.3"
     ],
     "misconception": {
      "right": "RLE là nén không mất dữ liệu: giải nén khôi phục đúng từng kí tự. Nhưng nếu chuỗi ít lặp lại, bản nén còn dài hơn bản gốc. Một số cách nén ảnh, nhạc khác chấp nhận mất chi tiết khó nhận ra để nhỏ hơn nữa — đó là nén mất dữ liệu, phải chọn đúng loại cho từng việc.",
      "wrong": "Nén dữ liệu luôn làm tệp nhỏ đi và luôn làm mất một phần nội dung."
     },
     "model": "compressionRle",
     "predict": {
      "answer": 2,
      "explain": "Mỗi kí tự đứng một mình thành một lượt dài 1, phải ghi cả số 1 lẫn kí tự: 8 lượt × 2 kí tự = 16. RLE chỉ có lợi khi có nhiều kí tự giống nhau liên tiếp.",
      "options": [
       "4 kí tự, ngắn hơn một nửa",
       "8 kí tự, bằng chuỗi gốc",
       "16 kí tự, dài gấp đôi chuỗi gốc"
      ],
      "q": "Chuỗi ABABABAB (8 kí tự xen kẽ) nén bằng RLE thành 1A1B1A1B1A1B1A1B. Kết quả nén dài bao nhiêu kí tự?"
     },
     "sample": {
      "formula": "Mỗi lượt gồm k kí tự x giống nhau liên tiếp được ghi thành k rồi x (2 kí tự nếu k < 10). Chuỗi mẫu có 5 lượt: 5A + 4B + 3C + 3D + 2A = 5A4B3C3D2A, dài 5 × 2 = 10 kí tự thay vì 17. Tổng số lượng 5 + 4 + 3 + 3 + 2 = 17 khớp độ dài gốc.",
      "frames": [
       {
        "caption": "Chuỗi gốc dài 17 kí tự. Năm chữ A đầu tiên giống nhau liên tiếp — đó là một lượt lặp.",
        "hi": [
         0,
         1,
         2,
         3,
         4
        ],
        "items": [
         "A",
         "A",
         "A",
         "A",
         "A",
         "B",
         "B",
         "B",
         "B",
         "C",
         "C",
         "C",
         "D",
         "D",
         "D",
         "A",
         "A"
        ],
        "label": "Hình A — Chuỗi gốc 17 kí tự",
        "labels": [
         0,
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8,
         9,
         10,
         11,
         12,
         13,
         14,
         15,
         16
        ],
        "type": "array"
       },
       {
        "caption": "Quét từ trái: 5 chữ A thành 5A, 4 chữ B thành 4B. Mỗi lượt chỉ cần ghi số lượng và một kí tự.",
        "groupLabels": [
         "lượt 1",
         "lượt 2",
         "chưa đếm",
         "chưa đếm",
         "chưa đếm"
        ],
        "groups": [
         [
          "5A"
         ],
         [
          "4B"
         ],
         [
          "C",
          "C",
          "C"
         ],
         [
          "D",
          "D",
          "D"
         ],
         [
          "A",
          "A"
         ]
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         "5A",
         "4B",
         "C",
         "C",
         "C",
         "D",
         "D",
         "D",
         "A",
         "A"
        ],
        "label": "Hình B — Đếm hai lượt đầu",
        "type": "groups"
       },
       {
        "caption": "Tiếp tục: 3C, 3D, rồi 2A ở cuối. Chữ A ở cuối là lượt riêng vì đã bị D ngăn cách — RLE chỉ gộp kí tự kề nhau.",
        "groupLabels": [
         "lượt 1",
         "lượt 2",
         "lượt 3",
         "lượt 4",
         "lượt 5"
        ],
        "groups": [
         [
          "5A"
         ],
         [
          "4B"
         ],
         [
          "3C"
         ],
         [
          "3D"
         ],
         [
          "2A"
         ]
        ],
        "hi": [
         2,
         3,
         4
        ],
        "items": [
         "5A",
         "4B",
         "3C",
         "3D",
         "2A"
        ],
        "label": "Hình C — Đếm hết các lượt",
        "type": "groups"
       },
       {
        "caption": "Bản nén 5A4B3C3D2A dài 10 kí tự, ngắn hơn gốc 7 kí tự. Giải nén viết lại từng kí tự đủ số lần sẽ ra đúng chuỗi ban đầu.",
        "head": [
         "Bản gốc",
         "Bản nén",
         "Tiết kiệm"
        ],
        "hi": [
         0
        ],
        "items": [
         "5A4B3C3D2A",
         "17 → 10 kí tự",
         "tiết kiệm 7"
        ],
        "label": "Hình Z — Bản nén 10 kí tự",
        "rows": [
         [
          "17 kí tự",
          "5A4B3C3D2A",
          "7 kí tự"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "chuoi = \"AAAAABBBBCCCDDDAA\"",
      "output": "Bản nén: 5A4B3C3D2A\nGiải nén: AAAAABBBBCCCDDDAA\nĐộ dài: 17 -> 10",
      "problem": "Nén chuỗi AAAAABBBBCCCDDDAA bằng RLE: mỗi lượt kí tự giống nhau liên tiếp ghi thành số lượng rồi đến kí tự. Cho biết bản nén, độ dài trước và sau khi nén, và kiểm tra giải nén có khôi phục đúng chuỗi gốc không.",
      "proof": "Giải nén là phép ngược chính xác: đọc từng cặp số lượng + kí tự và viết kí tự đủ số lần — 5A cho AAAAA, 4B cho BBBB, 3C cho CCC, 3D cho DDD, 2A cho AA; nối lại được đúng AAAAABBBBCCCDDDAA. Không thông tin nào bị mất vì mỗi lượt trong chuỗi gốc được ghi đủ số lượng và kí tự, và các lượt kề nhau luôn khác kí tự nên không nhập nhằng. Thuật toán quét 17 kí tự, so sánh 16 cặp kề nhau để tìm ranh giới lượt.",
      "pseudo": "ĐỌC chuoi\nket_qua ← rỗng; dem ← 1\nVỚI i từ 1 đến độ dài chuoi − 1:\n    NẾU chuoi[i] = chuoi[i−1]: dem ← dem + 1\n    NGƯỢC LẠI: ket_qua ← ket_qua + dem + chuoi[i−1]; dem ← 1\nket_qua ← ket_qua + dem + kí tự cuối\nIN ket_qua",
      "python": "chuoi = \"AAAAABBBBCCCDDDAA\"\nnen = \"\"\ndem = 1\nfor i in range(1, len(chuoi)):\n    if chuoi[i] == chuoi[i - 1]:\n        dem += 1\n    else:\n        nen += str(dem) + chuoi[i - 1]\n        dem = 1\nnen += str(dem) + chuoi[-1]\ngiai = \"\"\nfor i in range(0, len(nen), 2):\n    giai += nen[i + 1] * int(nen[i])\nprint(\"Bản nén:\", nen)\nprint(\"Giải nén:\", giai)\nprint(\"Độ dài:\", len(chuoi), \"->\", len(nen))",
      "scratch": "Khi bấm cờ xanh → đặt [chuoi] thành (AAAAABBBBCCCDDDAA) → đặt [dem] thành (1) → đặt [ket_qua] thành () → đặt [i] thành (2) → lặp lại (chiều dài của (chuoi) − 1) lần: nếu (kí tự (i) của (chuoi)) = (kí tự ((i)−(1)) của (chuoi)) thì thay đổi [dem] một lượng (1), ngược lại đặt [ket_qua] thành (kết hợp (ket_qua) (kết hợp (dem) (kí tự ((i)−(1)) của (chuoi)))) rồi đặt [dem] thành (1); thay đổi [i] một lượng (1) → sau vòng lặp nối thêm (dem) và kí tự cuối → nói (ket_qua) trong 2 giây.",
      "table": {
       "head": [
        "Lượt",
        "Kí tự",
        "Số lượng",
        "Ghi thành"
       ],
       "rows": [
        [
         "1",
         "A",
         "5",
         "5A"
        ],
        [
         "2",
         "B",
         "4",
         "4B"
        ],
        [
         "3",
         "C",
         "3",
         "3C"
        ],
        [
         "4",
         "D",
         "3",
         "3D"
        ],
        [
         "5",
         "A",
         "2",
         "2A"
        ],
        [
         "Tổng",
         "5 lượt",
         "17 kí tự gốc",
         "5A4B3C3D2A (10 kí tự)"
        ]
       ]
      },
      "variant": "Đổi chuỗi thành ABABABAB: mỗi kí tự là một lượt dài 1 nên bản nén là 1A1B1A1B1A1B1A1B, dài 16 kí tự — gấp đôi gốc. Cùng một thuật toán, dữ liệu nhiều lặp thì thắng lớn, dữ liệu xen kẽ thì thua. Vì vậy phần mềm nén thật thường thử nhiều cách và chọn cách cho kết quả nhỏ nhất."
     },
     "scenario": "Một bức ảnh, một bài hát gửi qua mạng đều phải gọn nhẹ. Máy tính nén dữ liệu bằng cách tìm phần lặp lại và ghi ngắn hơn: thay vì viết năm chữ A liên tiếp, chỉ ghi 5A. Nén giỏi thì tệp nhỏ đi nhiều mà mở ra vẫn nguyên vẹn từng kí tự.",
     "slug": "nen-du-lieu",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A hay ra bài đếm kí tự liên tiếp trong chuỗi bằng Python — đúng vòng quét của RLE."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, đếm lượt lặp bằng biến đếm và vòng lặp qua từng kí tự là bài luyện vòng lặp, biến rất vừa sức."
      }
     ],
     "title": "Nén dữ liệu"
    },
    {
     "code": "8.3",
     "exercises": [
      {
       "hint": "S→U, A→C, C→E, H→J; kiểm tra lại bằng cách dịch lùi 2.",
       "level": "Dễ",
       "task": "Mã hóa từ SACH bằng Caesar khóa 2. Viết rõ từng chữ dịch thành chữ nào."
      },
      {
       "hint": "Dịch lùi 3 từng chữ: E→B, D→A, R→O.",
       "level": "Trung bình",
       "task": "Một bản mã Caesar là EDR (khóa 3). Giải mã thành từ có nghĩa. Sau đó mã hóa lại từ đó với khóa 5."
      },
      {
       "hint": "Chỉ có 26 khóa; thử từng khóa và xem bản giải mã nào đọc thành chữ có nghĩa.",
       "level": "Nâng cao",
       "task": "Em nhận được bản mã KRF WRW nhưng không biết khóa. Hãy mô tả cách thử mọi khóa để tìm thông điệp gốc và giải thích vì sao cách này làm Caesar không an toàn."
      },
      {
       "hint": "Dùng (ord(ch) - 65 + khoa) % 26 + 65 để mã hóa và trừ khoa để giải mã; khóa 26 cho kết quả như khóa 0.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python mã hóa và giải mã Caesar cho thông điệp bất kì gồm chữ hoa A–Z và dấu cách, với khóa nhập từ bàn phím. Kiểm tra giải mã luôn khôi phục đúng thông điệp gốc với khóa 0, 3, 25 và 26."
      }
     ],
     "goal": "Hiểu mã Caesar: mỗi chữ cái được dịch vòng quanh bảng 26 chữ cái theo khóa k bằng phép cộng modulo 26; giải mã là dịch ngược lại k bước. Khóa là phần bí mật, cách mã hóa thì ai cũng biết được.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.5",
      "8.2",
      "8.6"
     ],
     "misconception": {
      "right": "Caesar chỉ có 26 khóa, thử hết cả 26 là phá được trong chớp mắt. Mã hóa thật dùng khóa rất dài và phép toán phức tạp hơn nhiều. Điều cần giữ bí mật là khóa, không phải cách mã hóa; và không bao giờ chia sẻ mật khẩu, mã xác thực với bất kì ai.",
      "wrong": "Mã Caesar đủ an toàn để giấu mật khẩu hay tin nhắn riêng tư, miễn là không ai biết cách mã hóa."
     },
     "model": "cipherKey",
     "predict": {
      "answer": 0,
      "explain": "Bảng chữ cái xếp thành vòng tròn 26 chữ: Z dịch 1 thành A, 2 thành B, 3 thành C. Phép modulo 26 làm cho việc dịch vòng luôn có kết quả.",
      "options": [
       "Chữ C, vì dịch vòng qua đầu bảng",
       "Không mã được, vì hết bảng chữ cái",
       "Vẫn là Z"
      ],
      "q": "Mã Caesar với khóa 3: chữ Z (chữ cuối bảng chữ cái) được mã thành chữ nào?"
     },
     "sample": {
      "formula": "Đánh số A=0, B=1, …, Z=25. Mã hóa: c = (x + k) mod 26; giải mã: x = (c − k) mod 26, với k = 3. Ví dụ H là 7: (7 + 3) mod 26 = 10 là K. Z là 25: (25 + 3) mod 26 = 2 là C — modulo làm phép dịch vòng qua đầu bảng.",
      "frames": [
       {
        "caption": "Thông điệp HOC TOT gồm 6 chữ cái và 1 dấu cách. Khóa là 3: mỗi chữ cái sẽ dịch tiến 3 bước.",
        "hi": [
         0
        ],
        "items": [
         "H",
         "O",
         "C",
         "␣",
         "T",
         "O",
         "T"
        ],
        "label": "Hình A — Thông điệp gốc",
        "offset": 0,
        "pattern": "HOC TOT",
        "patternHi": [],
        "patternLabel": "Khóa +3",
        "text": "HOC TOT",
        "textHi": [
         0
        ],
        "textLabel": "Gốc",
        "type": "textalign"
       },
       {
        "caption": "H dịch 3 thành K, O thành R, C thành F. Dấu cách giữ nguyên để còn thấy ranh giới từ.",
        "hi": [
         0,
         1,
         2
        ],
        "items": [
         "H→K",
         "O→R",
         "C→F",
         "␣",
         "T",
         "O",
         "T"
        ],
        "label": "Hình B — Dịch ba chữ đầu",
        "offset": 0,
        "pattern": "KRF TOT",
        "patternHi": [
         0,
         1,
         2
        ],
        "patternLabel": "Đang dịch",
        "text": "HOC TOT",
        "textHi": [
         0,
         1,
         2
        ],
        "textLabel": "Gốc",
        "type": "textalign"
       },
       {
        "caption": "T dịch 3 thành W, O thành R, T thành W. Chữ giống nhau luôn mã thành chữ giống nhau — đây cũng là điểm yếu của Caesar.",
        "hi": [
         4,
         5,
         6
        ],
        "items": [
         "K",
         "R",
         "F",
         "␣",
         "T→W",
         "O→R",
         "T→W"
        ],
        "label": "Hình C — Dịch nốt phần còn lại",
        "offset": 0,
        "pattern": "KRF WRW",
        "patternHi": [
         4,
         5,
         6
        ],
        "patternLabel": "Bản mã",
        "text": "HOC TOT",
        "textHi": [
         4,
         5,
         6
        ],
        "textLabel": "Gốc",
        "type": "textalign"
       },
       {
        "activeEdges": [
         [
          "a",
          "b"
         ],
         [
          "b",
          "c"
         ]
        ],
        "caption": "Bản mã KRF WRW trông vô nghĩa với người không có khóa. Người nhận dịch lùi 3 bước từng chữ để đọc lại HOC TOT.",
        "edges": [
         [
          "a",
          "b"
         ],
         [
          "b",
          "c"
         ]
        ],
        "hi": [
         2
        ],
        "items": [
         "Bản mã: KRF WRW",
         "Dịch lùi 3",
         "HOC TOT"
        ],
        "label": "Hình Z — Bản mã và giải mã",
        "nodes": [
         {
          "id": "a",
          "label": "KRF WRW",
          "x": 290,
          "y": 50
         },
         {
          "id": "b",
          "label": "dịch lùi 3",
          "x": 290,
          "y": 150
         },
         {
          "id": "c",
          "label": "HOC TOT",
          "x": 290,
          "y": 250
         }
        ],
        "type": "flow",
        "viewBox": "0 0 580 300"
       }
      ],
      "input": "thong_diep = \"HOC TOT\", khoa = 3",
      "output": "Bản mã: KRF WRW\nGiải mã: HOC TOT",
      "problem": "Mã hóa thông điệp HOC TOT bằng mã Caesar khóa 3 trên bảng 26 chữ cái A–Z (không dấu), giữ nguyên dấu cách. Sau đó giải mã để kiểm tra khôi phục đúng thông điệp gốc.",
      "proof": "Giải mã là phép ngược của mã hóa: cộng k rồi trừ k trên vòng tròn 26 chữ luôn trở về vị trí ban đầu, vì (x + k − k) mod 26 = x. Kiểm tra từng chữ của bản mã KRF WRW dịch lùi 3: K→H, R→O, F→C, W→T, R→O, W→T, được đúng HOC TOT. Nhưng cũng chính vì chỉ có 26 khóa có thể, kẻ lạ thử lần lượt 26 khóa sẽ thấy một bản giải mã đọc được thành chữ có nghĩa — Caesar chỉ để học nguyên lí, không để bảo vệ bí mật thật.",
      "pseudo": "ĐỌC thong_diep, khoa\nban_ma ← rỗng\nVỚI MỖI kí tự ch trong thong_diep:\n    NẾU ch là chữ cái: ban_ma ← ban_ma + chữ cái ở vị trí (vị trí của ch + khoa) mod 26\n    NGƯỢC LẠI: ban_ma ← ban_ma + ch\nIN ban_ma\n(Giải mã: trừ khoa thay vì cộng)",
      "python": "thong_diep = \"HOC TOT\"\nkhoa = 3\nban_ma = \"\"\nfor ch in thong_diep:\n    if ch == \" \":\n        ban_ma += \" \"\n    else:\n        ban_ma += chr((ord(ch) - 65 + khoa) % 26 + 65)\ngiai_ma = \"\"\nfor ch in ban_ma:\n    if ch == \" \":\n        giai_ma += \" \"\n    else:\n        giai_ma += chr((ord(ch) - 65 - khoa) % 26 + 65)\nprint(\"Bản mã:\", ban_ma)\nprint(\"Giải mã:\", giai_ma)",
      "scratch": "Khi bấm cờ xanh → đặt [bang_chu] thành (ABCDEFGHIJKLMNOPQRSTUVWXYZ) → đặt [thong_diep] thành (HOC TOT) → đặt [khoa] thành (3) → đặt [ban_ma] thành () → đặt [i] thành (1) → lặp lại (chiều dài của (thong_diep)) lần: đặt [ch] thành (kí tự (i) của (thong_diep)); nếu (ch) = ( ) thì đặt [ban_ma] thành (kết hợp (ban_ma) ( )), ngược lại tìm vị trí của (ch) trong (bang_chu) bằng vòng lặp đếm, cộng (khoa), nếu vượt quá 26 thì trừ 26, rồi nối kí tự ở vị trí mới vào (ban_ma); thay đổi [i] một lượng (1) → nói (ban_ma) trong 2 giây.",
      "table": {
       "head": [
        "Chữ gốc",
        "Số thứ tự",
        "Cộng khóa 3",
        "Chữ mã"
       ],
       "rows": [
        [
         "H",
         "7",
         "(7 + 3) mod 26 = 10",
         "K"
        ],
        [
         "O",
         "14",
         "(14 + 3) mod 26 = 17",
         "R"
        ],
        [
         "C",
         "2",
         "(2 + 3) mod 26 = 5",
         "F"
        ],
        [
         "T",
         "19",
         "(19 + 3) mod 26 = 22",
         "W"
        ],
        [
         "O",
         "14",
         "(14 + 3) mod 26 = 17",
         "R"
        ],
        [
         "T",
         "19",
         "(19 + 3) mod 26 = 22",
         "W"
        ]
       ]
      },
      "variant": "Đổi khóa thành 5: H→M, O→T, C→H, T→Y nên HOC TOT thành MTH YTY. Cùng một thông điệp, khóa khác cho bản mã khác hẳn. Nếu khóa là 26 thì mỗi chữ dịch trọn một vòng và bản mã trùng thông điệp gốc — khóa 0 và khóa 26 là một."
     },
     "scenario": "Em gửi một tin nhắn, tin nhắn đi qua nhiều máy trung gian trước khi tới người nhận. Mã hóa biến tin nhắn thành dãy kí tự trông vô nghĩa, chỉ người có đúng khóa mới đọc lại được. Cách mã hóa cổ nhất là dịch mỗi chữ cái đi một số bước cố định — đơn giản để hiểu, nhưng cũng dễ bị phá.",
     "slug": "ma-hoa-va-khoa",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A hay ra bài dịch kí tự trong chuỗi bằng Python với phép chia lấy dư — đúng kĩ thuật modulo của Caesar."
      },
      {
       "bang": "D1",
       "why": "Trong Scratch, tra vị trí chữ cái trong bảng chữ và dịch vòng là bài luyện chuỗi, vòng lặp và điều kiện rất hay."
      }
     ],
     "title": "Mã hóa và khóa"
    },
    {
     "code": "8.4",
     "exercises": [
      {
       "hint": "Cộng thời gian từng đoạn: 7 + 6 và 4 + 2 + 6.",
       "level": "Dễ",
       "task": "Trên bản đồ bài mẫu, tính tổng thời gian của lộ trình Nhà → Chợ → Trường và Nhà → Công viên → Chợ → Trường. Lộ trình nào nhanh hơn?"
      },
      {
       "hint": "Chốt Nhà 0, rồi Công viên 4; qua Công viên, Chợ còn 6 phút.",
       "level": "Trung bình",
       "task": "Chạy tay Dijkstra trên bản đồ bài mẫu nhưng đích là Chợ. Viết thứ tự các địa điểm được chốt cho tới khi chốt được Chợ và khoảng cách cuối cùng."
      },
      {
       "hint": "Từ Nhà đoạn ngắn nhất là tới Công viên 4; từ Công viên đoạn ngắn nhất chưa đi là tới Chợ 2; rồi Chợ tới Trường 6.",
       "level": "Nâng cao",
       "task": "Một bạn chọn tham lam: ở mỗi ngã rẽ luôn đi đoạn ngắn nhất. Từ Nhà, bạn ấy đi đâu trước, rồi đi đâu tiếp, và tổng thời gian tới Trường là bao nhiêu? So sánh với lộ trình tối ưu 11 phút."
      },
      {
       "hint": "Thêm Sân bóng vào từ điển duong ở cả hai chiều; qua Sân bóng là 4 + 5 + 3 = 12 phút.",
       "level": "Chuyên sâu",
       "task": "Sửa chương trình Python bài mẫu để nhận thêm một địa điểm Sân bóng nối với Công viên 5 phút và Trường 3 phút. Tìm lộ trình nhanh nhất từ Nhà tới Trường trên bản đồ mới và kiểm tra bằng cách liệt kê các lộ trình ứng viên."
      }
     ],
     "goal": "Hiểu Dijkstra trên bản đồ nhỏ: mỗi địa điểm giữ khoảng cách tốt nhất đã biết từ điểm đi; lặp lại việc chốt địa điểm chưa chốt có khoảng cách nhỏ nhất và nới lỏng các cạnh kề, cho tới khi chốt được đích.",
     "grades": [
      4,
      5
     ],
     "links": [
      "5.4",
      "3.1",
      "8.5"
     ],
     "misconception": {
      "right": "Phải cộng tổng thời gian cả lộ trình. Chọn đoạn ngắn nhất trước mắt (tham lam) có thể dẫn vào ngõ cụt tốn thời gian về sau; Dijkstra xét toàn cục bằng cách chốt dần các khoảng cách chắc chắn nhất.",
      "wrong": "Đường ngắn nhất là đường ít đoạn nhất, hoặc cứ chọn đoạn ngắn nhất ở mỗi ngã rẽ là tới đích nhanh nhất."
     },
     "model": "routePlanner",
     "predict": {
      "answer": 1,
      "explain": "Dijkstra luôn chốt địa điểm chưa chốt có khoảng cách nhỏ nhất — Công viên 4 phút. Khoảng cách đó không thể còn đường nào ngắn hơn, vì mọi đường khác đều phải đi qua một địa điểm đã xa ít nhất 4 phút rồi cộng thêm thời gian dương.",
      "options": [
       "Thư viện, vì xa nhất nên xử lí trước",
       "Công viên, vì khoảng cách 4 là nhỏ nhất",
       "Chợ, vì nằm giữa"
      ],
      "q": "Từ Nhà, khoảng cách đã biết: Công viên 4 phút, Chợ 7 phút, Thư viện 10 phút. Dijkstra sẽ chốt địa điểm nào trước tiên?"
     },
     "sample": {
      "formula": "dist[v] là thời gian nhanh nhất đã biết từ Nhà tới v. Khi chốt u, với mỗi địa điểm kề v: nếu dist[u] + thoi_gian(u, v) < dist[v] thì cập nhật dist[v] và ghi tiền nhiệm của v là u. Kết quả: dist = {Nhà: 0, Công viên: 4, Chợ: 6, Thư viện: 7, Trường: 11}.",
      "frames": [
       {
        "activeEdges": [
         [
          "Nhà",
          "Công viên"
         ],
         [
          "Nhà",
          "Chợ"
         ],
         [
          "Nhà",
          "Thư viện"
         ]
        ],
        "caption": "Năm địa điểm, bảy đoạn đường hai chiều. Cần đi từ Nhà tới Trường nhanh nhất; thử mọi lộ trình thì nhiều, Dijkstra sẽ chốt dần từng khoảng cách chắc chắn.",
        "done": [],
        "edges": [
         [
          "Nhà",
          "Công viên",
          4
         ],
         [
          "Nhà",
          "Chợ",
          7
         ],
         [
          "Nhà",
          "Thư viện",
          10
         ],
         [
          "Công viên",
          "Chợ",
          2
         ],
         [
          "Công viên",
          "Thư viện",
          3
         ],
         [
          "Chợ",
          "Trường",
          6
         ],
         [
          "Thư viện",
          "Trường",
          4
         ]
        ],
        "hi": [
         0
        ],
        "items": [
         "Nhà·0",
         "Công viên·∞",
         "Chợ·∞",
         "Thư viện·∞",
         "Trường·∞"
        ],
        "label": "Hình A — Bản đồ và các đoạn đường",
        "legend": "Số trong nút là phút nhanh nhất đã biết · Xanh: đã chốt · Xanh dương: cạnh đang xét/cập nhật · Cam: lộ trình cuối",
        "nodes": [
         {
          "id": "Nhà",
          "name": "Nhà",
          "x": 70,
          "y": 175
         },
         {
          "id": "Công viên",
          "name": "Công viên",
          "x": 245,
          "y": 65
         },
         {
          "id": "Chợ",
          "name": "Chợ",
          "x": 245,
          "y": 285
         },
         {
          "id": "Thư viện",
          "name": "Thư viện",
          "x": 430,
          "y": 65
         },
         {
          "id": "Trường",
          "name": "Trường",
          "x": 535,
          "y": 175
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "activeEdges": [
         [
          "Công viên",
          "Chợ"
         ],
         [
          "Công viên",
          "Thư viện"
         ]
        ],
        "caption": "Từ Nhà biết Công viên 4, Chợ 7, Thư viện 10. Chốt Công viên (nhỏ nhất), qua Công viên thì Chợ còn 4 + 2 = 6 và Thư viện còn 4 + 3 = 7 — đều tốt hơn đường thẳng từ Nhà.",
        "done": [
         "Nhà",
         "Công viên"
        ],
        "edges": [
         [
          "Nhà",
          "Công viên",
          4
         ],
         [
          "Nhà",
          "Chợ",
          7
         ],
         [
          "Nhà",
          "Thư viện",
          10
         ],
         [
          "Công viên",
          "Chợ",
          2
         ],
         [
          "Công viên",
          "Thư viện",
          3
         ],
         [
          "Chợ",
          "Trường",
          6
         ],
         [
          "Thư viện",
          "Trường",
          4
         ]
        ],
        "hi": [
         2,
         3
        ],
        "items": [
         "Nhà·0",
         "Công viên·4",
         "Chợ·6",
         "Thư viện·7",
         "Trường·∞"
        ],
        "label": "Hình B — Chốt Công viên, cập nhật Chợ và Thư viện",
        "legend": "Số trong nút là phút nhanh nhất đã biết · Xanh: đã chốt · Xanh dương: cạnh đang xét/cập nhật · Cam: lộ trình cuối",
        "nodes": [
         {
          "id": "Nhà",
          "name": "Nhà",
          "x": 70,
          "y": 175
         },
         {
          "id": "Công viên",
          "name": "Công viên",
          "x": 245,
          "y": 65
         },
         {
          "id": "Chợ",
          "name": "Chợ",
          "x": 245,
          "y": 285
         },
         {
          "id": "Thư viện",
          "name": "Thư viện",
          "x": 430,
          "y": 65
         },
         {
          "id": "Trường",
          "name": "Trường",
          "x": 535,
          "y": 175
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "activeEdges": [
         [
          "Chợ",
          "Trường"
         ],
         [
          "Thư viện",
          "Trường"
         ]
        ],
        "caption": "Chốt Chợ 6: Trường tạm biết 6 + 6 = 12. Chốt Thư viện 7: qua Thư viện, Trường còn 7 + 4 = 11, tốt hơn nên cập nhật.",
        "done": [
         "Nhà",
         "Công viên",
         "Chợ",
         "Thư viện"
        ],
        "edges": [
         [
          "Nhà",
          "Công viên",
          4
         ],
         [
          "Nhà",
          "Chợ",
          7
         ],
         [
          "Nhà",
          "Thư viện",
          10
         ],
         [
          "Công viên",
          "Chợ",
          2
         ],
         [
          "Công viên",
          "Thư viện",
          3
         ],
         [
          "Chợ",
          "Trường",
          6
         ],
         [
          "Thư viện",
          "Trường",
          4
         ]
        ],
        "hi": [
         4
        ],
        "items": [
         "Nhà·0",
         "Công viên·4",
         "Chợ·6",
         "Thư viện·7",
         "Trường·11"
        ],
        "label": "Hình C — Chốt Chợ rồi Thư viện",
        "legend": "Số trong nút là phút nhanh nhất đã biết · Xanh: đã chốt · Xanh dương: cạnh đang xét/cập nhật · Cam: lộ trình cuối",
        "nodes": [
         {
          "id": "Nhà",
          "name": "Nhà",
          "x": 70,
          "y": 175
         },
         {
          "id": "Công viên",
          "name": "Công viên",
          "x": 245,
          "y": 65
         },
         {
          "id": "Chợ",
          "name": "Chợ",
          "x": 245,
          "y": 285
         },
         {
          "id": "Thư viện",
          "name": "Thư viện",
          "x": 430,
          "y": 65
         },
         {
          "id": "Trường",
          "name": "Trường",
          "x": 535,
          "y": 175
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "activeEdges": [],
        "caption": "Trường được chốt với 11 phút. Truy vết ngược các địa điểm tiền nhiệm: Trường ← Thư viện ← Công viên ← Nhà. Lộ trình nhanh nhất dài 4 + 3 + 4 = 11 phút.",
        "done": [
         "Nhà",
         "Công viên",
         "Chợ",
         "Thư viện",
         "Trường"
        ],
        "edges": [
         [
          "Nhà",
          "Công viên",
          4
         ],
         [
          "Nhà",
          "Chợ",
          7
         ],
         [
          "Nhà",
          "Thư viện",
          10
         ],
         [
          "Công viên",
          "Chợ",
          2
         ],
         [
          "Công viên",
          "Thư viện",
          3
         ],
         [
          "Chợ",
          "Trường",
          6
         ],
         [
          "Thư viện",
          "Trường",
          4
         ]
        ],
        "hi": [
         0,
         1,
         3,
         4
        ],
        "items": [
         "Nhà·0",
         "Công viên·4",
         "Chợ·6",
         "Thư viện·7",
         "Trường·11"
        ],
        "label": "Hình Z — Chốt Trường, truy vết lộ trình",
        "legend": "Số trong nút là phút nhanh nhất đã biết · Xanh: đã chốt · Xanh dương: cạnh đang xét/cập nhật · Cam: lộ trình cuối",
        "nodes": [
         {
          "id": "Nhà",
          "name": "Nhà",
          "x": 70,
          "y": 175
         },
         {
          "id": "Công viên",
          "name": "Công viên",
          "x": 245,
          "y": 65
         },
         {
          "id": "Chợ",
          "name": "Chợ",
          "x": 245,
          "y": 285
         },
         {
          "id": "Thư viện",
          "name": "Thư viện",
          "x": 430,
          "y": 65
         },
         {
          "id": "Trường",
          "name": "Trường",
          "x": 535,
          "y": 175
         }
        ],
        "path": [
         "Nhà",
         "Công viên",
         "Thư viện",
         "Trường"
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "7 đoạn đường hai chiều với thời gian: Nha-Cong vien 4, Nha-Cho 7, Nha-Thu vien 10, Cong vien-Cho 2, Cong vien-Thu vien 3, Cho-Truong 6, Thu vien-Truong 4",
      "output": "Lộ trình: Nhà -> Công viên -> Thư viện -> Trường\nTổng thời gian: 11 phút",
      "problem": "Bản đồ đi học với thời gian từng đoạn đường (phút): Nhà–Công viên 4, Nhà–Chợ 7, Nhà–Thư viện 10, Công viên–Chợ 2, Công viên–Thư viện 3, Chợ–Trường 6, Thư viện–Trường 4. Dùng Dijkstra tìm lộ trình nhanh nhất từ Nhà tới Trường và tổng thời gian.",
      "proof": "Mỗi lần chốt, địa điểm được chọn có dist nhỏ nhất trong số chưa chốt. Mọi lộ trình khác tới nó đều phải rời khỏi vùng đã chốt qua một địa điểm chưa chốt có dist lớn hơn hoặc bằng, rồi cộng thêm thời gian đoạn đường dương, nên không thể ngắn hơn dist hiện tại — khoảng cách đó là tối ưu và chốt được. Áp dụng lần lượt: Nhà 0, Công viên 4, Chợ 6, Thư viện 7, Trường 11. Kiểm tra các lộ trình còn lại: qua Chợ là 4 + 2 + 6 = 12, Nhà–Chợ–Trường là 7 + 6 = 13, Nhà–Thư viện–Trường là 10 + 4 = 14, đều dài hơn 11.",
      "pseudo": "dist[Nhà] ← 0; dist[còn lại] ← vô cực; chưa chốt = mọi địa điểm\nLẶP cho tới khi Trường được chốt:\n    u ← địa điểm chưa chốt có dist nhỏ nhất; chốt u\n    VỚI MỖI địa điểm kề v của u chưa chốt:\n        NẾU dist[u] + thời gian(u, v) < dist[v]:\n            dist[v] ← dist[u] + thời gian(u, v); truoc[v] ← u\nTruy vết truoc từ Trường về Nhà để in lộ trình",
      "python": "duong = {\n    \"Nhà\": [(\"Công viên\", 4), (\"Chợ\", 7), (\"Thư viện\", 10)],\n    \"Công viên\": [(\"Nhà\", 4), (\"Chợ\", 2), (\"Thư viện\", 3)],\n    \"Chợ\": [(\"Nhà\", 7), (\"Công viên\", 2), (\"Trường\", 6)],\n    \"Thư viện\": [(\"Nhà\", 10), (\"Công viên\", 3), (\"Trường\", 4)],\n    \"Trường\": [(\"Chợ\", 6), (\"Thư viện\", 4)],\n}\ndist = {điểm: 10 ** 9 for điểm in duong}\ndist[\"Nhà\"] = 0\ntruoc = {}\nda_chot = set()\nwhile len(da_chot) < len(duong):\n    u = min((d for d in duong if d not in da_chot), key=lambda d: dist[d])\n    da_chot.add(u)\n    for v, t in duong[u]:\n        if dist[u] + t < dist[v]:\n            dist[v] = dist[u] + t\n            truoc[v] = u\nlo_trinh = [\"Trường\"]\nwhile lo_trinh[-1] != \"Nhà\":\n    lo_trinh.append(truoc[lo_trinh[-1]])\nlo_trinh.reverse()\nprint(\"Lộ trình:\", \" -> \".join(lo_trinh))\nprint(\"Tổng thời gian:\", dist[\"Trường\"], \"phút\")",
      "scratch": "Khi bấm cờ xanh → tạo hai danh sách [ten] gồm (Nhà, Công viên, Chợ, Thư viện, Trường) và [dist] gồm (0, 999, 999, 999, 999) → tạo danh sách [da_chot] toàn (0) → lặp lại 5 lần: quét [dist] tìm địa điểm chưa chốt có dist nhỏ nhất, đặt [u] là vị trí đó và đánh dấu đã chốt; với mỗi đoạn đường nối từ u (kiểm tra bằng các khối nếu theo từng cặp địa điểm), nếu (dist của điểm kề) > (dist của u) + (thời gian đoạn) thì cập nhật dist của điểm kề và ghi tiền nhiệm vào danh sách [truoc] → nói (kết hợp [Trường: ] (mục 5 của [dist])) trong 2 giây.",
      "table": {
       "head": [
        "Bước chốt",
        "Địa điểm chốt",
        "Khoảng cách chốt",
        "Cập nhật sau khi chốt"
       ],
       "rows": [
        [
         "1",
         "Nhà",
         "0",
         "Công viên 4, Chợ 7, Thư viện 10"
        ],
        [
         "2",
         "Công viên",
         "4",
         "Chợ 7 → 6, Thư viện 10 → 7"
        ],
        [
         "3",
         "Chợ",
         "6",
         "Trường 12"
        ],
        [
         "4",
         "Thư viện",
         "7",
         "Trường 12 → 11"
        ],
        [
         "5",
         "Trường",
         "11",
         "Truy vết: Nhà → Công viên → Thư viện → Trường"
        ]
       ]
      },
      "variant": "Giờ cao điểm: đoạn Công viên–Thư viện tắc, thời gian tăng từ 3 lên 9 phút. Qua Thư viện thành 4 + 9 + 4 = 17 phút, trong khi qua Chợ là 4 + 2 + 6 = 12 phút, nên lộ trình nhanh nhất đổi thành Nhà → Công viên → Chợ → Trường, 12 phút. Ứng dụng chỉ đường chạy lại Dijkstra mỗi khi dữ liệu giao thông thay đổi."
     },
     "scenario": "Ứng dụng chỉ đường không thử mọi con đường có thể đi — số đường bùng nổ quá nhanh. Nó dùng thuật toán Dijkstra: luôn chốt địa điểm gần điểm xuất phát nhất trong số chưa chốt, rồi cập nhật khoảng cách tới các địa điểm kề. Nhờ vậy lộ trình ngắn nhất được tìm ra mà không cần đi thử từng đường.",
     "slug": "lich-trinh-va-ban-do",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A có dạng bài đường đi ngắn nhất trên lưới, bản đồ nhỏ bằng Python — Dijkstra là công cụ chuẩn."
      },
      {
       "bang": "M1",
       "why": "Bài tư duy đồ thị: chốt dần khoảng cách chắc chắn nhất thay vì thử mọi lộ trình."
      }
     ],
     "title": "Lịch trình và bản đồ"
    },
    {
     "code": "8.5",
     "exercises": [
      {
       "hint": "Điểm của E là 6 + 4 + 2 = 12, nằm giữa C (13) và D (10).",
       "level": "Dễ",
       "task": "Một trang E có khớp 2, uy tín 2, mới 2. Tính điểm theo công thức bài mẫu và cho biết E sẽ đứng ở vị trí nào trong thứ tự A, C, D, B."
      },
      {
       "hint": "Tính 2×khớp + 4×uy tín cho từng trang; C được 4 + 12 = 16.",
       "level": "Trung bình",
       "task": "Chấm lại 4 trang bài mẫu với trọng số ưu tiên uy tín (2, 4, 0) và viết thứ tự mới. Trang nào đứng đầu, vì sao?"
      },
      {
       "hint": "Nghĩ tới nhãn “Quảng cáo”, kiểm tra tên trang, đối chiếu nhiều nguồn và hỏi thầy cô.",
       "level": "Nâng cao",
       "task": "Một trang quảng cáo trả tiền để đứng đầu nhưng nội dung không liên quan. Theo em, máy tìm kiếm nên gắn nhãn thế nào để người dùng không bị lừa, và em kiểm tra một kết quả tìm kiếm bằng cách nào trước khi tin?"
      },
      {
       "hint": "Điểm là tổng trọng số nhân tiêu chí; dùng sort với key âm để giảm dần và giữ thứ tự gốc khi bằng điểm.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python chấm điểm và xếp hạng cho danh sách trang bất kì với trọng số nhập từ bàn phím. Thử cả ba bộ trọng số trong bài mẫu và biến thể, kiểm tra ba thứ tự khác nhau."
      }
     ],
     "goal": "Hiểu xếp hạng là chấm điểm có trọng số: điểm của một trang bằng tổng trọng số nhân với từng tiêu chí; đổi trọng số thì thứ tự kết quả đổi theo, nên thứ tự phản ánh lựa chọn thiết kế chứ không phải sự thật tuyệt đối.",
     "grades": [
      4,
      5
     ],
     "links": [
      "3.6",
      "8.1",
      "8.6"
     ],
     "misconception": {
      "right": "Thứ tự phụ thuộc công thức chấm điểm do người thiết kế chọn, cộng thêm quảng cáo được gắn nhãn riêng. Trang đứng đầu chỉ là trang được chấm cao theo công thức đó; em vẫn cần kiểm tra nguồn, đối chiếu vài trang và hỏi thầy cô khi chưa chắc.",
      "wrong": "Kết quả đứng đầu trang tìm kiếm là kết quả đúng nhất, và mọi máy tìm kiếm đều xếp hạng giống nhau."
     },
     "model": "searchRanking",
     "predict": {
      "answer": 1,
      "explain": "A được 3×3 + 2×2 + 1 = 14 điểm; C được 3×2 + 2×3 + 1 = 13 điểm. Khớp từ khóa được trọng số lớn nhất nên A thắng sát nút dù uy tín thấp hơn.",
      "options": [
       "Trang C, vì uy tín cao hơn",
       "Trang A, vì 14 điểm so với 13 điểm",
       "Bằng nhau"
      ],
      "q": "Tìm “robot học tập”. Trang A khớp 3 từ khóa, uy tín 2, mới 1. Trang C khớp 2 từ khóa, uy tín 3, mới 1. Với công thức điểm = 3×khớp + 2×uy tín + 1×mới, trang nào đứng trước?"
     },
     "sample": {
      "formula": "điểm = 3×khop + 2×uy_tin + 1×moi. A: 9 + 4 + 1 = 14; B: 3 + 2 + 3 = 8; C: 6 + 6 + 1 = 13; D: 3 + 4 + 3 = 10. Xếp hạng là sắp xếp giảm dần theo điểm, cùng kĩ thuật sắp xếp ở miền 2.",
      "frames": [
       {
        "caption": "Chỉ mục (nút 3.6) tìm ra 4 trang chứa từ khóa. Việc tiếp theo là chấm điểm để xếp thứ tự hiển thị.",
        "head": [
         "Trang",
         "Khớp",
         "Uy tín",
         "Mới"
        ],
        "hi": [
         0
        ],
        "items": [
         "Tìm: robot học tập",
         "A: khớp 3, uy tín 2, mới 1",
         "B: khớp 1, uy tín 1, mới 3",
         "C: khớp 2, uy tín 3, mới 1",
         "D: khớp 1, uy tín 2, mới 3"
        ],
        "label": "Hình A — Câu tìm kiếm và 4 trang ứng viên",
        "rows": [
         [
          "A",
          3,
          2,
          1
         ],
         [
          "B",
          1,
          1,
          3
         ],
         [
          "C",
          2,
          3,
          1
         ],
         [
          "D",
          1,
          2,
          3
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Khớp từ khóa nhân trọng số 3: A được 9, B được 3, C được 6, D được 3. A dẫn trước nhờ khớp cả ba từ.",
        "hi": [
         0
        ],
        "items": [
         9,
         3,
         6,
         3
        ],
        "label": "Hình B — Phần điểm khớp từ khóa",
        "labels": [
         "A",
         "B",
         "C",
         "D"
        ],
        "type": "bars"
       },
       {
        "caption": "Cộng 2×uy tín + 1×mới: A thành 14, B thành 8, C thành 13, D thành 10. Uy tín cao giúp C bám sát A.",
        "hi": [
         0,
         2
        ],
        "items": [
         14,
         8,
         13,
         10
        ],
        "label": "Hình C — Cộng uy tín và độ mới",
        "labels": [
         "A",
         "B",
         "C",
         "D"
        ],
        "type": "bars"
       },
       {
        "caption": "Sắp xếp giảm dần: A, C, D, B. Trang B mới nhất nhưng khớp ít từ khóa và uy tín thấp nên đứng cuối.",
        "head": [
         "Hạng",
         "Trang",
         "Điểm"
        ],
        "hi": [
         0
        ],
        "items": [
         "1. A: 14",
         "2. C: 13",
         "3. D: 10",
         "4. B: 8"
        ],
        "label": "Hình Z — Thứ tự hiển thị",
        "rows": [
         [
          1,
          "A",
          14
         ],
         [
          2,
          "C",
          13
         ],
         [
          3,
          "D",
          10
         ],
         [
          4,
          "B",
          8
         ]
        ],
        "type": "table"
       }
      ],
      "input": "4 trang (khop, uy_tin, moi): A (3, 2, 1), B (1, 1, 3), C (2, 3, 1), D (1, 2, 3); trong so (3, 2, 1)",
      "output": "A: 14\nC: 13\nD: 10\nB: 8",
      "problem": "Tìm kiếm “robot học tập” cho 4 trang: A “Robot học tập cho lớp 5” (khớp 3 từ khóa, uy tín 2, mới 1), B “Robot đồ chơi mới” (khớp 1, uy tín 1, mới 3), C “Học tập hiệu quả” (khớp 2, uy tín 3, mới 1), D “Tin robot hôm nay” (khớp 1, uy tín 2, mới 3). Chấm điểm theo công thức điểm = 3×khớp + 2×uy tín + 1×mới và xếp hạng 4 trang; bằng điểm giữ thứ tự gốc.",
      "proof": "Cả 4 trang đều được chấm điểm nên thứ tự 14 ≥ 13 ≥ 10 ≥ 8 là thứ tự giảm dần duy nhất theo công thức đã chọn. Nhưng kết quả phụ thuộc trọng số: nếu ưu tiên độ mới với trọng số (1, 1, 4) thì D được 15, B được 14 và đứng đầu; nếu ưu tiên uy tín với trọng số (2, 4, 0) thì C được 16 và đứng đầu. Cùng dữ liệu, ba công thức cho ba trang đứng đầu khác nhau — xếp hạng là lựa chọn thiết kế, không phải phán quyết đúng sai.",
      "pseudo": "ĐỌC danh sách trang (khop, uy_tin, moi) và trọng số (3, 2, 1)\nVỚI MỖI trang:\n    điểm ← 3×khop + 2×uy_tin + 1×moi\nSẮP XẾP trang theo điểm giảm dần (bằng điểm giữ thứ tự gốc)\nHIỂN THỊ theo thứ tự đã sắp xếp",
      "python": "trang = [(\"A\", 3, 2, 1), (\"B\", 1, 1, 3), (\"C\", 2, 3, 1), (\"D\", 1, 2, 3)]\nđiểm = [(ten, 3 * khop + 2 * uy_tin + moi)\n        for ten, khop, uy_tin, moi in trang]\nđiểm.sort(key=lambda x: -x[1])\nfor ten, d in điểm:\n    print(f\"{ten}: {d}\")",
      "scratch": "Khi bấm cờ xanh → tạo ba danh sách [ten] gồm (A, B, C, D), [khop] gồm (3, 1, 2, 1), [uy_tin] gồm (2, 1, 3, 2), [moi] gồm (1, 3, 1, 3) và danh sách [điểm] rỗng → đặt [i] thành (1) → lặp lại 4 lần: thêm ((3)×(mục (i) của [khop]) + (2)×(mục (i) của [uy_tin]) + (mục (i) của [moi])) vào [điểm]; thay đổi [i] một lượng (1) → sắp xếp giảm dần bằng vòng lặp đổi chỗ đồng thời ở cả hai danh sách [ten] và [điểm] → nói (kết hợp [Đứng đầu: ] (mục 1 của [ten])) trong 2 giây.",
      "table": {
       "head": [
        "Trang",
        "3×khớp",
        "2×uy tín",
        "1×mới",
        "Tổng điểm"
       ],
       "rows": [
        [
         "A Robot học tập cho lớp 5",
         "9",
         "4",
         "1",
         "14"
        ],
        [
         "B Robot đồ chơi mới",
         "3",
         "2",
         "3",
         "8"
        ],
        [
         "C Học tập hiệu quả",
         "6",
         "6",
         "1",
         "13"
        ],
        [
         "D Tin robot hôm nay",
         "3",
         "4",
         "3",
         "10"
        ],
        [
         "Thứ tự hiển thị",
         "—",
         "—",
         "—",
         "A, C, D, B"
        ]
       ]
      },
      "variant": "Đổi trọng số để ưu tiên tin mới nhất: điểm = 1×khớp + 1×uy tín + 4×mới. Khi đó D được 1 + 2 + 12 = 15, B được 1 + 1 + 12 = 14, A và C cùng 9 điểm (A đứng trước theo thứ tự gốc). Thứ tự thành D, B, A, C — hai trang tin mới nhảy lên đầu dù khớp ít từ khóa hơn."
     },
     "scenario": "Gõ một câu tìm kiếm, hàng nghìn trang khớp từ khóa nhưng chỉ vài trang đầu được em nhìn thấy. Máy tìm kiếm chấm điểm từng trang theo nhiều tiêu chí — khớp từ khóa, uy tín nguồn, độ mới — rồi sắp xếp giảm dần. Hiểu cách chấm điểm, em sẽ biết kết quả đứng đầu chưa chắc đã đúng nhất.",
     "slug": "xep-hang-tim-kiem",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A hay yêu cầu tính điểm có trọng số rồi sắp xếp giảm dần bằng Python."
      },
      {
       "bang": "M1",
       "why": "Bài tư duy về trọng số: cùng dữ liệu, đổi trọng số là đổi kết quả — nền tảng để hiểu xếp hạng và gợi ý."
      }
     ],
     "title": "Xếp hạng tìm kiếm"
    },
    {
     "code": "8.6",
     "exercises": [
      {
       "hint": "Chữ in 80%, chữ nghiêng 60%, chung 7/10 = 70%.",
       "level": "Dễ",
       "task": "Một phần mềm nhận đúng 4/5 bài chữ in và 3/5 bài chữ nghiêng. Tính độ chính xác từng nhóm, độ chính xác chung và chênh lệch giữa hai nhóm."
      },
      {
       "hint": "Con số chung che mất nhóm chữ nghiêng chỉ đạt 40%; báo cáo cần nêu kết quả theo từng nhóm.",
       "level": "Trung bình",
       "task": "Vì sao chỉ báo cáo độ chính xác chung 70% trong bài mẫu là chưa đủ? Viết một câu báo cáo đầy đủ hơn cho thầy cô."
      },
      {
       "hint": "Nghĩ tới dữ liệu luyện cân bằng, kiểm tra theo nhóm, thầy cô xem lại bài điểm thấp bất thường và cách học sinh phản hồi.",
       "level": "Nâng cao",
       "task": "Trường em định dùng phần mềm nhận dạng chữ để chấm bài kiểm tra viết tay. Nêu ba việc cần làm trước và trong khi dùng để không bạn nào bị thiệt vì máy chấm sai."
      },
      {
       "hint": "Độ chính xác nhóm bằng sum của danh sách chia độ dài nhân 100; chênh lệch lớn nhất là max trừ min.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nhận kết quả đúng/sai (1/0) của nhiều nhóm bài, in độ chính xác từng nhóm, độ chính xác chung và chênh lệch lớn nhất giữa các nhóm; cảnh báo nếu chênh lệch vượt quá 20 điểm phần trăm. Thử với dữ liệu bài mẫu."
      }
     ],
     "goal": "Hiểu sai lệch thuật toán: dữ liệu luyện tập không đại diện đầy đủ làm độ chính xác chênh lệch giữa các nhóm; cần đo kết quả theo từng nhóm, bổ sung dữ liệu cân bằng và để con người xem lại quyết định quan trọng.",
     "grades": [
      5
     ],
     "links": [
      "8.1",
      "8.5",
      "1.6"
     ],
     "misconception": {
      "right": "Thuật toán học từ dữ liệu con người đưa vào; dữ liệu lệch, tiêu chí chấm lệch hoặc dùng sai hoàn cảnh đều làm kết quả lệch. Điểm máy chấm là một dấu hiệu để kiểm tra lại, không phải phán quyết cuối cùng về một con người.",
      "wrong": "Máy tính khách quan tuyệt đối nên quyết định của thuật toán luôn công bằng, và điểm máy chấm thấp nghĩa là bài làm kém."
     },
     "model": "biasAlgorithm",
     "predict": {
      "answer": 1,
      "explain": "Số trung bình chung gộp hai nhóm rất khác nhau: chữ in 100%, chữ nghiêng 40%. Chỉ nhìn con số chung sẽ không thấy nhóm nào đang bị thiệt. Máy không có ý định; dữ liệu luyện tập thiếu bài chữ nghiêng mới là gốc rễ.",
      "options": [
       "Không che giấu gì, 70% là đủ tốt cho mọi bạn",
       "Nhóm chữ nghiêng chỉ đạt 40%, thấp hơn hẳn nhóm chữ in 100%",
       "Phần mềm chắc chắn cố ý chấm thấp bài chữ nghiêng"
      ],
      "q": "Phần mềm nhận đúng 5/5 bài chữ in và 2/5 bài chữ nghiêng. Độ chính xác chung là 7/10 = 70%. Con số 70% này che giấu điều gì?"
     },
     "sample": {
      "formula": "Độ chính xác một nhóm = số bài nhận đúng / tổng số bài của nhóm × 100%. Dữ liệu lệch: chữ in 5/5 = 100%, chữ nghiêng 2/5 = 40%, chung 7/10 = 70%. Dữ liệu cân bằng: chữ in 5/5 = 100%, chữ nghiêng 4/5 = 80%, chung 9/10 = 90%.",
      "frames": [
       {
        "caption": "Trong 10 bài mẫu luyện tập, chỉ 2 bài là chữ nghiêng. Máy học kĩ chữ in nhưng gần như chưa học chữ nghiêng.",
        "head": [
         "Kiểu chữ",
         "Bài mẫu luyện"
        ],
        "hi": [
         1
        ],
        "items": [
         "Chữ in: 8 bài mẫu",
         "Chữ nghiêng: 2 bài mẫu"
        ],
        "label": "Hình A — Dữ liệu luyện tập bị lệch",
        "rows": [
         [
          "Chữ in",
          8
         ],
         [
          "Chữ nghiêng",
          2
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Độ chính xác: chữ in 100%, chữ nghiêng 40%, chung 70%. Con số chung 70% che mất khoảng cách 60 điểm phần trăm giữa hai nhóm.",
        "hi": [
         1
        ],
        "items": [
         100,
         40,
         70
        ],
        "label": "Hình B — Kiểm tra: chênh lệch lộ rõ",
        "labels": [
         "in",
         "nghiêng",
         "chung"
        ],
        "type": "bars"
       },
       {
        "caption": "Bổ sung bài mẫu chữ nghiêng để hai nhóm ngang nhau trong dữ liệu luyện tập. Máy được học cả hai kiểu chữ.",
        "head": [
         "Kiểu chữ",
         "Bài mẫu luyện"
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         "Chữ in: 5 bài mẫu",
         "Chữ nghiêng: 5 bài mẫu"
        ],
        "label": "Hình C — Luyện lại bằng dữ liệu cân bằng",
        "rows": [
         [
          "Chữ in",
          5
         ],
         [
          "Chữ nghiêng",
          5
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Sau khi cân bằng dữ liệu: chữ in 100%, chữ nghiêng 80%, chung 90%. Chênh lệch còn 20 điểm phần trăm — tốt hơn nhiều nhưng vẫn cần theo dõi và để thầy cô xem lại bài bị máy chấm sai.",
        "hi": [
         1,
         2
        ],
        "items": [
         100,
         80,
         90
        ],
        "label": "Hình Z — Kiểm tra lại: khoảng cách thu hẹp",
        "labels": [
         "in",
         "nghiêng",
         "chung"
        ],
        "type": "bars"
       }
      ],
      "input": "Dữ liệu luyện lệch: 8 in, 2 nghiêng. Kiểm tra: in đúng 5/5, nghiêng đúng 2/5. Dữ liệu luyện cân bằng: 5 in, 5 nghiêng; kiểm tra lại: in 5/5, nghiêng 4/5",
      "output": "Dữ liệu lệch: chung 70%, chữ in 100%, chữ nghiêng 40%\nDữ liệu cân bằng: chung 90%, chữ in 100%, chữ nghiêng 80%",
      "problem": "Phần mềm nhận dạng chữ viết tay được luyện bằng 10 bài mẫu: 8 bài chữ in, 2 bài chữ nghiêng. Kiểm tra trên 10 bài viết đúng nội dung: 5 bài chữ in được nhận đúng cả 5, 5 bài chữ nghiêng chỉ nhận đúng 2. Tính độ chính xác chung và theo từng nhóm. Sau đó luyện lại bằng dữ liệu cân bằng 5 bài in, 5 bài nghiêng: chữ in vẫn đúng 5/5, chữ nghiêng đúng 4/5. So sánh hai lần.",
      "proof": "Cả 10 bài kiểm tra đều viết đúng nội dung, nên mọi lần nhận sai đều là lỗi của phần mềm, không phải lỗi người viết. Với dữ liệu lệch, nhóm chữ nghiêng bị nhận sai 3/5 bài trong khi nhóm chữ in không sai bài nào: kết quả không công bằng giữa hai nhóm dù thuật toán áp dụng cùng một quy tắc cho mọi bài. Sau khi dữ liệu luyện cân bằng, lỗi ở nhóm chữ nghiêng giảm từ 3 xuống 1. Điều này cho thấy gốc rễ nằm ở dữ liệu luyện tập thiếu đại diện. Tuy vậy, một lần kiểm tra nhỏ chưa chứng minh được mọi trường hợp: cần kiểm tra trên nhiều bài hơn, nhiều nhóm hơn, và luôn có con người xem lại khi quyết định ảnh hưởng tới người khác.",
      "pseudo": "ĐỌC kết quả kiểm tra theo từng nhóm (đúng, tong)\nVỚI MỖI nhóm:\n    do_chinh_xac[nhóm] ← đúng / tổng × 100%\ndo_chinh_xac_chung ← tổng đúng mọi nhóm / tổng bài × 100%\nNẾU chênh lệch giữa các nhóm lớn:\n    BÁO CÁO nhóm bị thiệt, bổ sung dữ liệu luyện cho nhóm đó,\n    luyện lại và kiểm tra lại; con người xem lại các bài bị chấm sai",
      "python": "lech_in = [1, 1, 1, 1, 1]\nlech_nghieng = [1, 1, 0, 0, 0]\ncan_bang_nghieng = [1, 1, 1, 1, 0]\nfor ten, in_dung, nghieng_dung in [\n        (\"Dữ liệu lệch\", lech_in, lech_nghieng),\n        (\"Dữ liệu cân bằng\", lech_in, can_bang_nghieng)]:\n    chung = (sum(in_dung) + sum(nghieng_dung)) * 100 // 10\n    phan_tram_in = sum(in_dung) * 100 // 5\n    phan_tram_nghieng = sum(nghieng_dung) * 100 // 5\n    print(f\"{ten}: chung {chung}%, chữ in {phan_tram_in}%, \"\n          f\"chữ nghiêng {phan_tram_nghieng}%\")",
      "scratch": "Khi bấm cờ xanh → tạo danh sách [in_dung] gồm (1, 1, 1, 1, 1) và [nghieng_dung] gồm (1, 1, 0, 0, 0), trong đó 1 là nhận đúng, 0 là nhận sai → đặt [tong_in] thành (0), lặp qua danh sách cộng dồn → đặt [tong_nghieng] thành (0), lặp qua danh sách cộng dồn → đặt [phan_tram_in] thành ((tong_in) / (5) × (100)) → đặt [phan_tram_nghieng] thành ((tong_nghieng) / (5) × (100)) → nói (kết hợp [Chữ nghiêng: ] (kết hợp (phan_tram_nghieng) [%])) trong 2 giây. Đổi danh sách chữ nghiêng thành (1, 1, 1, 1, 0) để xem trường hợp dữ liệu cân bằng.",
      "table": {
       "head": [
        "Nhóm bài",
        "Dữ liệu lệch: đúng/tổng",
        "Độ chính xác",
        "Dữ liệu cân bằng: đúng/tổng",
        "Độ chính xác"
       ],
       "rows": [
        [
         "Chữ in",
         "5/5",
         "100%",
         "5/5",
         "100%"
        ],
        [
         "Chữ nghiêng",
         "2/5",
         "40%",
         "4/5",
         "80%"
        ],
        [
         "Chung",
         "7/10",
         "70%",
         "9/10",
         "90%"
        ],
        [
         "Chênh lệch giữa hai nhóm",
         "—",
         "60 điểm %",
         "—",
         "20 điểm %"
        ]
       ]
      },
      "variant": "Cùng một cơ chế xuất hiện ở gợi ý nội dung (8.1) và xếp hạng tìm kiếm (8.5): nếu dữ liệu quá khứ chỉ ghi nhận một nhóm người dùng hay một loại trang, hệ thống sẽ phục vụ nhóm đó tốt hơn hẳn các nhóm còn lại. Cách phòng tránh chung: đo kết quả theo từng nhóm, bổ sung dữ liệu còn thiếu, công khai tiêu chí chấm, cho phép người dùng phản hồi và khiếu nại, và không dùng thuật toán một mình để quyết định việc quan trọng như điểm số, tuyển chọn hay kỉ luật."
     },
     "scenario": "Một phần mềm nhận dạng chữ viết tay được luyện chủ yếu bằng bài chữ in thẳng. Khi chấm bài chữ nghiêng, nó nhận sai nhiều hơn hẳn, dù các bạn viết đúng. Thuật toán không cố ý thiên vị ai: nó chỉ học từ dữ liệu luyện tập lệch, rồi lặp lại cái lệch đó ở quy mô lớn. Nhận ra điều này giúp em không tin máy một cách mù quáng.",
     "slug": "thuat-toan-co-the-sai-lech",
     "status": "sau",
     "tht": [],
     "title": "Thuật toán có thể sai lệch"
    },
    {
     "code": "8.7",
     "exercises": [
      {
       "hint": "Tổng có trọng số: 9 + 8 + 15 + 1 = 33, chữ số kiểm tra là 7, mã đầy đủ 38517.",
       "level": "Dễ",
       "task": "Cuốn sách có 4 chữ số dữ liệu 3, 8, 5, 1. Tính chữ số kiểm tra theo quy tắc trọng số 3, 1, 3, 1 và viết mã đầy đủ."
      },
      {
       "hint": "38517 cho tổng 40, hợp lệ. 38571 cho tổng 9 + 8 + 15 + 7 + 1 = 40 — hãy tính lại cẩn thận và nhận xét: đây là trường hợp đổi chỗ hai chữ số chênh nhau 6 và 1... kiểm tra bằng chương trình để chắc chắn.",
       "level": "Trung bình",
       "task": "Kiểm tra hai mã nhập vào 38517 và 38571: mã nào hợp lệ? Mã còn lại sai ở đâu so với mã đúng của bài tập trước?"
      },
      {
       "hint": "Chọn hai chữ số kề nhau chênh nhau đúng 5, ví dụ 1 và 6 ở hai vị trí trọng số 3 và 1: đổi chỗ làm tổng thay đổi (3 − 1) × 5 = 10, vẫn chia hết cho 10.",
       "level": "Nâng cao",
       "task": "Tìm một mã 5 chữ số hợp lệ mà khi đổi chỗ hai chữ số kề nhau, mã mới vẫn hợp lệ. Giải thích bằng phép tính vì sao lỗi đổi chỗ này lọt qua được."
      },
      {
       "hint": "Lặp qua từng vị trí và từng chữ số khác chữ số gốc; kết quả đúng là bắt được cả 45/45 lỗi một chữ số.",
       "level": "Chuyên sâu",
       "task": "Viết chương trình Python nhận một mã 5 chữ số dạng chuỗi, in «hợp lệ» hoặc «không hợp lệ». Sau đó thử mọi lỗi gõ sai một chữ số của mã 47296 (5 vị trí × 9 chữ số thay thế = 45 mã sai) và đếm xem chương trình bắt được bao nhiêu lỗi."
      }
     ],
     "goal": "Hiểu chữ số kiểm tra: thêm một chữ số tính từ các chữ số còn lại để máy phát hiện lỗi gõ nhầm khi nhập mã. Biết cách tính bằng tổng có trọng số chia lấy dư 10, và giới hạn của nó: chỉ báo có lỗi, không tự sửa được lỗi.",
     "grades": [
      4,
      5
     ],
     "links": [
      "8.3",
      "1.6",
      "3.5"
     ],
     "misconception": {
      "right": "Chữ số kiểm tra không giấu thông tin gì: ai biết quy tắc cũng tính được, nó chỉ để phát hiện lỗi gõ nhầm. Nó cũng không sửa được lỗi vì nhiều mã đúng khác nhau đều có thể biến thành cùng một mã sai. Và nó không bắt được mọi lỗi: đổi chỗ hai chữ số kề nhau chênh nhau đúng 5 (ví dụ 1 và 6) vẫn cho tổng chia hết cho 10 như cũ.",
      "wrong": "Chữ số kiểm tra giúp mã bí mật hơn và máy có thể tự sửa mọi lỗi nhập."
     },
     "model": "checkDigit",
     "predict": {
      "answer": 1,
      "explain": "Tổng có trọng số của 47286 là 39, không chia hết cho 10, nên máy biết mã đã bị nhập sai và báo lỗi. Máy không biết chữ số nào sai và sai thành gì, nên không tự sửa được — người nhập phải gõ lại.",
      "options": [
       "Chấp nhận, vì chỉ sai một chữ số",
       "Báo mã không hợp lệ và yêu cầu nhập lại",
       "Tự sửa thành mã đúng 47296"
      ],
      "q": "Cuốn sách có mã đầy đủ 47296. Bạn nhập nhầm thành 47286 (chữ số 9 thành 8). Máy kiểm tra theo quy tắc tổng có trọng số sẽ làm gì?"
     },
     "sample": {
      "formula": "Chữ số kiểm tra c thỏa mãn (3·d1 + 1·d2 + 3·d3 + 1·d4 + c) chia hết cho 10, tức c = (10 − (3·d1 + d2 + 3·d3 + d4) mod 10) mod 10. Với 4, 7, 2, 9: tổng dữ liệu 34, c = (10 − 4) mod 10 = 6.",
      "frames": [
       {
        "caption": "Nhân từng chữ số dữ liệu với trọng số 3, 1, 3, 1 xen kẽ nhau. Trọng số khác nhau ở các vị trí kề nhau giúp bắt cả lỗi đổi chỗ hai chữ số.",
        "head": [
         "Chữ số",
         "Trọng số",
         "Tích"
        ],
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "4 × 3 = 12",
         "7 × 1 = 7",
         "2 × 3 = 6",
         "9 × 1 = 9"
        ],
        "label": "Hình A — Bốn chữ số dữ liệu và trọng số",
        "rows": [
         [
          4,
          3,
          12
         ],
         [
          7,
          1,
          7
         ],
         [
          2,
          3,
          6
         ],
         [
          9,
          1,
          9
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Tổng có trọng số của phần dữ liệu là 34. Chữ số kiểm tra bằng (10 − 34 mod 10) mod 10 = 6, để tổng toàn mã thành 40, chia hết cho 10.",
        "head": [
         "Phép tính",
         "Kết quả"
        ],
        "hi": [
         2,
         3
        ],
        "items": [
         "12 + 7 + 6 + 9 = 34",
         "34 chia 10 dư 4",
         "Cần cộng thêm 6 để thành 40",
         "Mã đầy đủ: 47296"
        ],
        "label": "Hình B — Tổng 34, chữ số kiểm tra là 6",
        "rows": [
         [
          "12 + 7 + 6 + 9",
          34
         ],
         [
          "34 chia 10 dư",
          4
         ],
         [
          "Cần cộng thêm",
          6
         ],
         [
          "Mã đầy đủ",
          "47296"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Máy tính lại tổng có trọng số của cả 5 chữ số. Tổng chia hết cho 10 nên mã được chấp nhận.",
        "head": [
         "Mã nhập",
         "Tổng có trọng số",
         "Kết luận"
        ],
        "hi": [
         0
        ],
        "items": [
         "4×3 + 7×1 + 2×3 + 9×1 + 6×1",
         "= 12 + 7 + 6 + 9 + 6 = 40",
         "40 chia hết cho 10: hợp lệ"
        ],
        "label": "Hình C — Nhập đúng 47296: tổng 40, hợp lệ",
        "rows": [
         [
          "47296",
          "12 + 7 + 6 + 9 + 6 = 40",
          "hợp lệ"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Chỉ một chữ số bị gõ nhầm (9 thành 8) đã làm tổng lệch khỏi bội của 10. Máy báo mã không hợp lệ ngay tại chỗ nhập, thay vì ghi nhầm sang cuốn sách khác.",
        "head": [
         "Mã nhập",
         "Tổng có trọng số",
         "Kết luận"
        ],
        "hi": [
         0
        ],
        "items": [
         "4×3 + 7×1 + 2×3 + 8×1 + 6×1",
         "= 12 + 7 + 6 + 8 + 6 = 39",
         "39 không chia hết cho 10: báo lỗi"
        ],
        "label": "Hình Z — Nhập nhầm 47286: tổng 39, bị bắt lỗi",
        "rows": [
         [
          "47286",
          "12 + 7 + 6 + 8 + 6 = 39",
          "báo lỗi"
         ]
        ],
        "type": "table"
       }
      ],
      "input": "Chữ số dữ liệu: 4 7 2 9; trọng số: 3 1 3 1; mã nhập thử: 47296 và 47286",
      "output": "Mã đầy đủ: 47296\nKiểm tra 47296: hợp lệ (tổng có trọng số 40)\nKiểm tra 47286: không hợp lệ (tổng có trọng số 39)",
      "problem": "Mã sách gồm 4 chữ số dữ liệu và 1 chữ số kiểm tra. Quy tắc: nhân các chữ số dữ liệu lần lượt với trọng số 3, 1, 3, 1 rồi cộng lại; chữ số kiểm tra là số cần cộng thêm để tổng chia hết cho 10. Cuốn sách có 4 chữ số dữ liệu là 4, 7, 2, 9. Tính chữ số kiểm tra, rồi kiểm tra hai mã nhập vào: 47296 và 47286 (mã thứ hai bị gõ nhầm chữ số 9 thành 8). Khi kiểm tra một mã đầy đủ, nhân 5 chữ số với trọng số 3, 1, 3, 1, 1 và xét tổng có chia hết cho 10 không.",
      "proof": "Nếu một chữ số dữ liệu bị nhập sai, tổng có trọng số thay đổi một lượng bằng trọng số nhân với mức thay đổi của chữ số: trọng số là 1 hoặc 3, mức thay đổi từ 1 tới 9. Tích này không bao giờ là bội của 10 (bội của 10 cần thừa số 2 và 5, trong khi 1 và 3 không có thừa số nào, mức thay đổi tối đa 9 cũng không bù được cả hai), nên tổng mới không còn chia hết cho 10 và lỗi chắc chắn bị phát hiện. Tương tự, gõ sai chính chữ số kiểm tra cũng làm tổng lệch khỏi bội của 10. Kiểm tra trực tiếp: mã đúng cho tổng 40, mã nhập nhầm cho tổng 39.",
      "pseudo": "du_lieu ← [4, 7, 2, 9];  trong_so ← [3, 1, 3, 1]\ntong ← 0\nVỚI MỖI vị trí i: tổng ← tổng + du_lieu[i] × trong_so[i]\nkiem_tra ← (10 − tổng mod 10) mod 10\nmã đầy đủ ← du_lieu nối với kiem_tra\nKHI NHẬP MÃ: tính tổng có trọng số của 5 chữ số (trọng số 3, 1, 3, 1, 1);\n    NẾU tổng mod 10 = 0 THÌ hợp lệ, CÒN LẠI báo nhập lại",
      "python": "du_lieu = [4, 7, 2, 9]\ntrong_so = [3, 1, 3, 1]\ntong = 0\nfor i in range(4):\n    tong += du_lieu[i] * trong_so[i]\nkiem_tra = (10 - tong % 10) % 10\nma_day_du = \"\".join(str(d) for d in du_lieu) + str(kiem_tra)\nprint(f\"Mã đầy đủ: {ma_day_du}\")\ntrong_so_day_du = [3, 1, 3, 1, 1]\nfor ma in [\"47296\", \"47286\"]:\n    tong_ma = 0\n    for i in range(5):\n        tong_ma += int(ma[i]) * trong_so_day_du[i]\n    if tong_ma % 10 == 0:\n        print(f\"Kiểm tra {ma}: hợp lệ (tổng có trọng số {tong_ma})\")\n    else:\n        print(f\"Kiểm tra {ma}: không hợp lệ (tổng có trọng số {tong_ma})\")",
      "scratch": "Tạo danh sách [trong_so] gồm 3, 1, 3, 1, 1. Khi bấm cờ xanh, hỏi «Nhập mã sách 5 chữ số» và chờ trả lời. Đặt biến [tong] = 0, biến [i] = 1; lặp lại 5 lần: cộng vào [tong] tích của (chữ số thứ [i] của câu trả lời) với (mục [i] của [trong_so]), rồi tăng [i] thêm 1. Sau vòng lặp, nếu [tong] mod 10 = 0 thì nói «Mã hợp lệ» và mở cửa thư viện, ngược lại nói «Mã không hợp lệ, nhập lại nhé».",
      "table": {
       "head": [
        "Bước",
        "Phép tính",
        "Kết quả"
       ],
       "rows": [
        [
         "Nhân trọng số phần dữ liệu",
         "4×3 + 7×1 + 2×3 + 9×1",
         "12 + 7 + 6 + 9 = 34"
        ],
        [
         "Tính chữ số kiểm tra",
         "(10 − 34 mod 10) mod 10",
         "6 → mã 47296"
        ],
        [
         "Kiểm tra mã nhập đúng 47296",
         "34 + 6 = 40",
         "Chia hết cho 10: hợp lệ"
        ],
        [
         "Kiểm tra mã nhập nhầm 47286",
         "12 + 7 + 6 + 8 + 6 = 39",
         "Không chia hết cho 10: báo lỗi"
        ]
       ]
      },
      "variant": "Đổi chỗ hai chữ số kề nhau thường bị bắt: nhập 74296 thay vì 47296 cho tổng 7×3 + 4 + 2×3 + 9 + 6 = 46, không chia hết cho 10. Nhưng nếu hai chữ số kề nhau chênh nhau đúng 5, ví dụ 1 và 6, việc đổi chỗ làm tổng thay đổi đúng 10 nên mã sai vẫn lọt qua. Mã vạch hàng hóa thật dùng cùng ý tưởng trọng số 3, 1 xen kẽ này; muốn bắt thêm lỗi, người ta dùng quy tắc phức tạp hơn với nhiều chữ số kiểm tra."
     },
     "scenario": "Mỗi cuốn sách trong thư viện có mã 4 chữ số. Khi nhập mã vào máy, chỉ cần gõ nhầm một chữ số là máy ghi nhầm sang cuốn sách khác. Để bắt lỗi, thư viện thêm chữ số thứ năm — chữ số kiểm tra — tính từ bốn chữ số đầu theo một quy tắc cố định. Nhập xong, máy tính lại quy tắc: không khớp thì báo «mã không hợp lệ, nhập lại» ngay, thay vì âm thầm ghi sai.",
     "slug": "chu-so-kiem-tra",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bảng A gặp chữ số kiểm tra khi xử lí mã số dạng chuỗi: tách từng chữ số, nhân trọng số, cộng dồn và xét chia lấy dư 10 — vòng lặp và phép dư cơ bản."
      },
      {
       "bang": "M1",
       "why": "Phép chia lấy dư và tính chất «thay đổi một chữ số làm tổng thay đổi không phải bội của 10» là lập luận số học vừa sức M1."
      },
      {
       "bang": "D1",
       "why": "Trò chơi Scratch nhập mã mở kho báu: chương trình kiểm tra chữ số cuối trước khi mở cửa, nhập sai thì nhân vật nhắc nhập lại — ứng dụng trực tiếp của kiểm tra dữ liệu nhập."
      }
     ],
     "title": "Chữ số kiểm tra — bắt lỗi nhập mã"
    },
    {
     "code": "8.8",
     "exercises": [
      {
       "hint": "Dữ liệu vào vị trí 3,5,6,7: p1 kiểm tra 0,1,1 cần 0; p2 kiểm tra 0,0,1 cần 1; p4 kiểm tra 1,0,1 cần 0. Mã là 0100101.",
       "level": "Dễ",
       "task": "Dữ liệu 0101 mã hóa Hamming (7,4) chẵn lẻ chẵn cho mã bảy bit nào?"
      },
      {
       "hint": "Dùng lại code bài mẫu; hội chứng phải chỉ đúng vị trí đã lật.",
       "level": "Trung bình",
       "task": "Viết chương trình Python mã hóa Hamming (7,4) cho dữ liệu tự chọn, lật một bit và sửa bằng hội chứng."
      },
      {
       "hint": "Vị trí lũy thừa hai thuộc đúng một nhóm kiểm tra của chính nó, làm mẫu nhóm thất bại đọc thành đúng vị trí lỗi. Đặt cuối mã phá vỡ tương ứng nhị phân này.",
       "level": "Nâng cao",
       "task": "Vì sao bit chẵn lẻ đặt tại vị trí lũy thừa hai 1, 2, 4 mà không đặt cuối mã?"
      },
      {
       "hint": "Chữ số kiểm tra rẻ, chỉ phát hiện, sửa bằng gửi lại tốn độ trễ. Hamming tốn thêm bit mỗi khối nhưng sửa ngay một lỗi, hợp đường truyền không gửi lại được như vệ tinh, bộ nhớ.",
       "level": "Chuyên sâu",
       "task": "So sánh chữ số kiểm tra 8.7, Hamming, và gửi lại khi lỗi: đánh đổi băng thông, độ trễ, khả năng sửa."
      }
     ],
     "goal": "Thêm bit chẵn lẻ đặt đúng vị trí lũy thừa hai để không chỉ phát hiện mà còn định vị và sửa một bit bị lật trong lúc truyền.",
     "grades": [
      5
     ],
     "links": [
      "8.7",
      "8.3",
      "8.2"
     ],
     "misconception": {
      "right": "Đặt bit chẵn lẻ tại vị trí lũy thừa hai với nhóm kiểm tra chồng chéo, mẫu nhóm thất bại mã hóa đúng vị trí bit lỗi. Hamming sửa một bit lỗi ngay tại máy nhận, không cần gửi lại.",
      "wrong": "Thêm bit chẵn lẻ chỉ giúp phát hiện lỗi như chữ số kiểm tra, sửa lỗi là việc của việc gửi lại."
     },
     "model": "hammingCode",
     "predict": {
      "answer": 0,
      "explain": "Mỗi vị trí thuộc đúng các nhóm là tổng nhị phân của nó: vị trí 5 = 1 + 4 thuộc nhóm 1 và 4. Mẫu thất bại 101 đọc thành số 5 chỉ đúng bit lỗi.",
      "options": [
       "Vị trí 5, vì 1 + 4 = 5",
       "Vị trí 2",
       "Không xác định được"
      ],
      "q": "Nhận mã bảy bit, nhóm kiểm tra 1 và 4 thất bại, nhóm 2 đạt. Bit lỗi ở vị trí nào?"
     },
     "sample": {
      "formula": "Hamming (7,4): 4 bit dữ liệu, 3 bit chẵn lẻ, sửa 1 bit lỗi, phát hiện 2 bit lỗi nếu dùng thêm bit chẵn lẻ tổng. Tổng quát 2^r ≥ m + r + 1 cho m bit dữ liệu, r bit chẵn lẻ.",
      "frames": [
       {
        "caption": "Vị trí 1, 2, 4 dành cho bit chẵn lẻ, dữ liệu 1, 0, 1, 1 điền phần còn lại.",
        "hi": [
         2,
         4,
         5,
         6
        ],
        "items": [
         "p1",
         "p2",
         "1",
         "p4",
         "0",
         "1",
         "1"
        ],
        "label": "Hình A — Bốn bit dữ liệu vào vị trí 3, 5, 6, 7",
        "labels": [
         "vị trí 1",
         "2",
         "3",
         "4",
         "5",
         "6",
         "7"
        ],
        "type": "array"
       },
       {
        "caption": "p1 kiểm tra vị trí 1,3,5,7 cho 0; p2 kiểm tra 2,3,6,7 cho 1; p4 kiểm tra 4,5,6,7 cho 0. Mã: 0110011.",
        "hi": [
         0,
         1,
         3
        ],
        "items": [
         0,
         1,
         1,
         0,
         0,
         1,
         1
        ],
        "label": "Hình B — Tính ba bit chẵn lẻ chẵn",
        "labels": [
         "p1",
         "p2",
         "d1",
         "p4",
         "d2",
         "d3",
         "d4"
        ],
        "type": "array"
       },
       {
        "caption": "Nhận được 0110111. Nhóm 1 và nhóm 4 kiểm tra thất bại, nhóm 2 đạt.",
        "hi": [
         4
        ],
        "items": [
         0,
         1,
         1,
         0,
         1,
         1,
         1
        ],
        "label": "Hình C — Bit 5 bị lật khi truyền",
        "labels": [
         "vị trí 1",
         "2",
         "3",
         "4",
         "5 lỗi",
         "6",
         "7"
        ],
        "type": "array"
       },
       {
        "caption": "Hội chứng đọc nhị phân 101 = 5. Sửa bit 5 khôi phục 0110011, dữ liệu 1011.",
        "done": [
         4
        ],
        "items": [
         0,
         1,
         1,
         0,
         0,
         1,
         1
        ],
        "label": "Hình Z — Hội chứng 101 chỉ vị trí 5, lật lại sửa xong",
        "labels": [
         "p1",
         "p2",
         "d1",
         "p4",
         "d2",
         "d3",
         "d4"
        ],
        "type": "array"
       }
      ],
      "input": "du_lieu = 1011",
      "output": "Mã Hamming: 0110011\nNhận được (bit 5 bị lật): 0110111\nHội chứng: 101 = vị trí lỗi 5\nĐã sửa: 0110011, dữ liệu: 1011",
      "problem": "Mã hóa dữ liệu 1011 bằng Hamming (7,4) chẵn lẻ chẵn. Bit thứ năm bị lật khi truyền; dùng hội chứng lỗi để định vị và sửa.",
      "proof": "Mỗi vị trí i thuộc đúng các nhóm kiểm tra là các bit 1 trong biểu diễn nhị phân của i. Một bit lỗi tại vị trí i làm thất bại đúng các nhóm đó, nên mẫu thất bại đọc thành i. Bit 5 làm nhóm 1 và 4 thất bại, hội chứng 101 = 5, lật bit 5 khôi phục mã gốc và dữ liệu 1011.",
      "pseudo": "đặt dữ liệu vào vị trí không phải lũy thừa hai\nbit chẵn lẻ tại 2^k kiểm tra các vị trí có bit k bằng 1\nkhi nhận: hội chứng ← mẫu nhóm thất bại đọc nhị phân\nNẾU hội chứng ≠ 0: lật bit tại vị trí hội chứng",
      "python": "du_lieu = [1, 0, 1, 1]\nma = [0, 0, du_lieu[0], 0, du_lieu[1], du_lieu[2], du_lieu[3]]\nfor k in [0, 1, 2]:\n    vi_tri = 2 ** k\n    tong = sum(ma[i - 1] for i in range(1, 8) if i & vi_tri and i != vi_tri)\n    ma[vi_tri - 1] = tong % 2\nprint(\"Mã Hamming:\", \"\".join(str(b) for b in ma))\nnhan = ma[:]\nnhan[4] = 1 - nhan[4]\nprint(\"Nhận được (bit 5 bị lật):\", \"\".join(str(b) for b in nhan))\nhoi_chung = 0\nfor k in [0, 1, 2]:\n    vi_tri = 2 ** k\n    tong = sum(nhan[i - 1] for i in range(1, 8) if i & vi_tri)\n    if tong % 2 == 1:\n        hoi_chung = hoi_chung + vi_tri\nprint(\"Hội chứng:\", format(hoi_chung, \"03b\"), \"= vị trí lỗi\", hoi_chung)\nnhan[hoi_chung - 1] = 1 - nhan[hoi_chung - 1]\nprint(\"Đã sửa:\", \"\".join(str(b) for b in nhan) + \", dữ liệu:\", \"\".join(str(nhan[i]) for i in [2, 4, 5, 6]))",
      "scratch": "khi bấm cờ xanh\nnói [Bit chẵn lẻ ở vị trí 1, 2, 4 kiểm tra các nhóm chồng chéo; mẫu nhóm thất bại chỉ đúng vị trí bit lỗi.]",
      "table": {
       "head": [
        "Nhóm kiểm tra",
        "Vị trí kiểm tra",
        "Mã gốc",
        "Mã nhận lỗi bit 5"
       ],
       "rows": [
        [
         "p1 (vị trí 1)",
         "1, 3, 5, 7",
         "0,1,0,1 chẵn đạt",
         "0,1,1,1 lẻ thất bại"
        ],
        [
         "p2 (vị trí 2)",
         "2, 3, 6, 7",
         "1,1,1,1 chẵn đạt",
         "1,1,1,1 chẵn đạt"
        ],
        [
         "p4 (vị trí 4)",
         "4, 5, 6, 7",
         "0,0,1,1 chẵn đạt",
         "0,1,1,1 lẻ thất bại"
        ],
        [
         "Hội chứng",
         "Thất bại ở nhóm 4 và 1",
         "000 không lỗi",
         "101 = vị trí 5"
        ]
       ]
      },
      "variant": "Mã QR và bộ nhớ máy chủ dùng mã sửa lỗi mạnh hơn sửa nhiều bit; thử lật hai bit để thấy Hamming (7,4) thường sửa sai, cần thêm bit chẵn lẻ tổng để phát hiện."
     },
     "scenario": "Gửi bốn bit dữ liệu 1011 qua đường truyền nhiễu. Mã Hamming (7,4) chèn ba bit chẵn lẻ vào vị trí 1, 2, 4, mỗi bit chẵn lẻ kiểm tra một nhóm vị trí riêng, thành mã bảy bit 0110011. Nếu một bit bị lật, các nhóm kiểm tra thất bại chỉ đúng vị trí bit lỗi như tọa độ: nhóm 1 và 4 thất bại nghĩa là bit 5 lỗi, lật lại là sửa xong. Chữ số kiểm tra 8.7 chỉ báo có lỗi; Hamming sửa được lỗi.",
     "slug": "ma-hamming",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Bit, chẵn lẻ và hội chứng nhị phân là bài Python bit nâng cao của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Vị trí lũy thừa hai và đọc hội chứng nhị phân là toán hệ nhị phân ứng dụng."
      }
     ],
     "title": "Mã Hamming — sửa một bit lỗi"
    },
    {
     "code": "8.9",
     "exercises": [
      {
       "hint": "Điểm (5,0); điểm (−5,0) cũng cách A 5. Một trạm không phân biệt được hai điểm.",
       "level": "Dễ",
       "task": "Người nhận cách trạm A(0,0) đúng 5 và nằm trên trục hoành dương. Tọa độ của người nhận là gì, còn điểm nào khác cũng cách A 5 trên trục hoành?"
      },
      {
       "hint": "Tính khoảng cách Euclid tới từng trạm bằng math.hypot và so với khoảng cách đo, cho phép sai số nhỏ.",
       "level": "Trung bình",
       "task": "Viết chương trình Python kiểm tra một điểm có thỏa ba khoảng cách cho trước tới ba trạm hay không."
      },
      {
       "hint": "Hai vòng tròn giao tối đa hai điểm đối xứng qua đường nối hai trạm. Trạm thứ ba ngoài đường đó có khoảng cách khác nhau tới hai điểm, chọn đúng một.",
       "level": "Nâng cao",
       "task": "Vì sao hai trạm chưa đủ định vị duy nhất trên mặt phẳng, ba trạm không thẳng hàng thì đủ?"
      },
      {
       "hint": "Sai số đồng hồ máy nhận: khoảng cách đo bị cộng chung một lượng chưa biết. Bốn phương trình giải ba tọa độ và sai số đồng hồ.",
       "level": "Chuyên sâu",
       "task": "GPS thật cần ít nhất bốn vệ tinh dù không gian chỉ ba chiều. Ẩn số thứ tư là gì và vì sao?"
      }
     ],
     "goal": "Xác định vị trí từ khoảng cách tới các vệ tinh đã biết vị trí: mỗi khoảng cách cho một vòng tròn, giao của chúng là vị trí người nhận.",
     "grades": [
      5
     ],
     "links": [
      "8.4",
      "5.4",
      "5.5"
     ],
     "misconception": {
      "right": "Vệ tinh chỉ phát tín hiệu thời gian; điện thoại tự đo khoảng cách tới nhiều vệ tinh và tự tính vị trí bằng hình học giao vòng tròn, không gửi vị trí lên vệ tinh trong quá trình định vị cơ bản.",
      "wrong": "GPS định vị bằng cách vệ tinh chụp ảnh và nhận diện điện thoại của em."
     },
     "model": "gpsTrilateration",
     "predict": {
      "answer": 0,
      "explain": "Mọi điểm cách trạm đúng khoảng cách đó tạo thành vòng tròn. Cần thêm trạm để thu hẹp giao điểm dần tới một vị trí duy nhất.",
      "options": [
       "Trên vòng tròn tâm trạm, bán kính bằng khoảng cách",
       "Đúng tại trạm phát",
       "Trên đường thẳng qua trạm"
      ],
      "q": "Biết khoảng cách tới đúng một trạm phát, vị trí người nhận nằm ở đâu?"
     },
     "sample": {
      "formula": "Trừ phương trình hai vòng tròn cho phương trình đường thẳng, giải hệ tuyến tính tìm tọa độ. Ba trạm đủ cho mặt phẳng hai chiều; không gian ba chiều cộng sai số đồng hồ cần bốn vệ tinh.",
      "frames": [
       {
        "caption": "Mỗi trạm đo một khoảng cách tới điểm cần tìm.",
        "edges": [
         [
          "A",
          "? "
         ],
         [
          "B",
          "? "
         ],
         [
          "C",
          "? "
         ]
        ],
        "label": "Hình A — Ba trạm phát và người nhận chưa biết",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 110,
          "y": 280
         },
         {
          "id": "B",
          "label": "B",
          "x": 530,
          "y": 280
         },
         {
          "id": "C",
          "label": "C",
          "x": 300,
          "y": 60
         },
         {
          "id": "? ",
          "label": "? ",
          "x": 300,
          "y": 190
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Người nhận nằm trên vòng tròn tâm A; vô số điểm thỏa mãn một trạm.",
        "edges": [
         [
          "A",
          "? "
         ]
        ],
        "hi": [
         0,
         3
        ],
        "label": "Hình B — Vòng tròn quanh A bán kính 5",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 110,
          "y": 280
         },
         {
          "id": "B",
          "label": "B",
          "x": 530,
          "y": 280
         },
         {
          "id": "C",
          "label": "C",
          "x": 300,
          "y": 60
         },
         {
          "id": "? ",
          "label": "? ",
          "x": 300,
          "y": 190
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Hai vòng tròn giao nhau tại hai điểm đối xứng qua đường AB; chưa đủ để chọn.",
        "edges": [
         [
          "A",
          "? "
         ],
         [
          "B",
          "? "
         ]
        ],
        "hi": [
         0,
         1,
         3
        ],
        "label": "Hình C — Thêm vòng tròn quanh B",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 110,
          "y": 280
         },
         {
          "id": "B",
          "label": "B",
          "x": 530,
          "y": 280
         },
         {
          "id": "C",
          "label": "C",
          "x": 300,
          "y": 60
         },
         {
          "id": "? ",
          "label": "? ",
          "x": 300,
          "y": 190
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       },
       {
        "caption": "Vòng tròn thứ ba chỉ qua một trong hai giao điểm: vị trí (3,4) thỏa cả ba khoảng cách.",
        "done": [
         3
        ],
        "edges": [
         [
          "A",
          "3,4"
         ],
         [
          "B",
          "3,4"
         ],
         [
          "C",
          "3,4"
         ]
        ],
        "label": "Hình Z — Trạm C chọn đúng điểm (3,4)",
        "legend": "GPS thật: ít nhất 4 vệ tinh vì thêm ẩn sai số đồng hồ.",
        "nodes": [
         {
          "id": "A",
          "label": "A",
          "x": 110,
          "y": 280
         },
         {
          "id": "B",
          "label": "B",
          "x": 530,
          "y": 280
         },
         {
          "id": "C",
          "label": "C",
          "x": 300,
          "y": 60
         },
         {
          "id": "3,4",
          "label": "3,4",
          "x": 300,
          "y": 190
         }
        ],
        "type": "graph",
        "viewBox": "0 0 620 350"
       }
      ],
      "input": "A(0,0) d=5, B(8,0) d=sqrt(41), C(3,10) d=6",
      "output": "Vị trí người nhận: (3.0, 4.0)",
      "problem": "Ba trạm A(0,0), B(8,0), C(3,10) đo khoảng cách tới người nhận lần lượt 5, căn 41 (khoảng 6,40), 6. Tìm tọa độ người nhận.",
      "proof": "Điểm (3,4) cách A căn(9+16) = 5, cách B căn(25+16) = căn 41, cách C căn(0+36) = 6, thỏa cả ba khoảng cách. Hai vòng tròn đầu giao tại (3,4) và (3,−4); khoảng cách tới C phân biệt hai điểm, chỉ (3,4) cách C đúng 6.",
      "pseudo": "mỗi trạm cho phương trình (x − xi)² + (y − yi)² = di²\ntrừ từng cặp phương trình để khử x² + y²\ngiải hệ tuyến tính tìm x, y",
      "python": "import math\n# A(0,0) d=5, B(8,0) d=sqrt(41), C(3,10) d=6\n# Tru phuong trinh A khoi B: -16x + 64 = 41 - 25 -> x = 3\nx = (64 - (41 - 25)) / 16\n# Tru phuong trinh A khoi C: -6x - 20y + 109 = 36 - 25 -> y = 4\ny = (109 - 6 * x - (36 - 25)) / 20\nprint(\"Vị trí người nhận:\", (x, y))",
      "scratch": "khi bấm cờ xanh\nnói [Mỗi khoảng cách vẽ một vòng tròn quanh trạm; giao của các vòng tròn là vị trí người nhận.]",
      "table": {
       "head": [
        "Trạm",
        "Tọa độ trạm",
        "Khoảng cách đo",
        "Kiểm tra điểm (3,4)"
       ],
       "rows": [
        [
         "A",
         "(0, 0)",
         "5",
         "căn(3² + 4²) = 5"
        ],
        [
         "B",
         "(8, 0)",
         "căn 41 ≈ 6,40",
         "căn(5² + 4²) = căn 41"
        ],
        [
         "C",
         "(3, 10)",
         "6",
         "căn(0² + 6²) = 6"
        ]
       ]
      },
      "variant": "Đo khoảng cách bằng thời gian tín hiệu: ánh sáng đi khoảng 300 000 km mỗi giây nên sai lệch đồng hồ một micro giây đã lệch vị trí khoảng 300 mét, lí do GPS cần vệ tinh thứ tư."
     },
     "scenario": "Điện thoại nhận tín hiệu từ vệ tinh, đo thời gian truyền nhân tốc độ ánh sáng thành khoảng cách. Biết khoảng cách tới một vệ tinh, điện thoại nằm trên vòng tròn quanh vệ tinh; hai vệ tinh giao nhau tại hai điểm; vệ tinh thứ ba chọn đúng một điểm. Bản đồ phẳng thu nhỏ: trạm A(0,0) cách 5, trạm B(8,0) cách căn 41, trạm C(3,10) cách 6. Giao của ba vòng tròn là điểm (3,4). GPS thật dùng ít nhất bốn vệ tinh vì còn phải giải cả sai số đồng hồ máy nhận.",
     "slug": "dinh-vi-gps",
     "status": "sau",
     "tht": [
      {
       "bang": "M1",
       "why": "Vòng tròn, giao điểm và định lí Pythagore là hình học lớp 5 mở rộng thành định vị thật."
      },
      {
       "bang": "A",
       "why": "Giải hệ tuyến tính từ phương trình vòng tròn là bài Python toán nâng cao."
      }
     ],
     "title": "Định vị GPS — giao của các vòng tròn khoảng cách"
    },
    {
     "code": "8.10",
     "exercises": [
      {
       "hint": "hop: P theo rác 1/14, theo thật 3/14. Xác suất thật 75 phần trăm, phân loại thư thật.",
       "level": "Dễ",
       "task": "Thư mới chỉ có từ hop. Điểm rác và thật theo dữ liệu bài mẫu, phân loại thế nào?"
      },
      {
       "hint": "Đếm từ hai lớp, làm mịn Laplace, nhân xác suất và chuẩn hóa như bài mẫu.",
       "level": "Trung bình",
       "task": "Viết chương trình Python Bayes ngây thơ phân loại một câu tự chọn với dữ liệu huấn luyện nhỏ tự tạo."
      },
      {
       "hint": "Xác suất từ lạ bằng 0 ở lớp chưa thấy làm tích điểm lớp đó thành 0 bất kể mọi từ còn lại, kết luận bị một từ duy nhất quyết định.",
       "level": "Nâng cao",
       "task": "Vì sao không làm mịn Laplace thì một từ lạ chưa từng thấy phá hỏng phân loại?"
      },
      {
       "hint": "Từ đi cùng nhau theo cụm nghĩa, không độc lập. Nhưng thứ hạng điểm hai lớp thường vẫn đúng dù xác suất tuyệt đối lệch, đủ để phân loại.",
       "level": "Chuyên sâu",
       "task": "Giả định ngây thơ các từ độc lập sai ở đâu trong câu thật, vì sao bộ lọc vẫn hiệu quả?"
      }
     ],
     "goal": "Phân loại thư rác bằng định lí Bayes ngây thơ: học tần suất từ trong thư rác và thư thật, kết hợp xác suất các từ trong thư mới.",
     "grades": [
      5
     ],
     "links": [
      "8.1",
      "8.5",
      "8.6",
      "1.7"
     ],
     "misconception": {
      "right": "Nó chỉ đếm tần suất từ và giả định các từ độc lập với nhau, giả định ngây thơ sai nhưng hiệu quả bất ngờ cho lọc thư rác. Nó không hiểu ngữ cảnh hay mỉa mai.",
      "wrong": "Bayes ngây thơ hiểu ý nghĩa câu văn như con người đọc thư."
     },
     "model": "naiveBayes",
     "predict": {
      "answer": 0,
      "explain": "Làm mịn Laplace cộng một cho mọi từ: từ chưa thấy vẫn có xác suất nhỏ 1/14 thay vì 0, tránh một từ lạ xóa sạch mọi bằng chứng khác.",
      "options": [
       "(0 + 1) / (6 + 8) = 1/14",
       "0, thư thật không bao giờ có từ này",
       "1/2"
      ],
      "q": "Từ trung xuất hiện 2 lần trong 6 từ thư rác, 0 lần trong 6 từ thư thật, từ điển 8 từ. Xác suất làm mịn Laplace của trung theo thư thật là?"
     },
     "sample": {
      "formula": "Điểm lớp = xác suất tiên nghiệm × tích xác suất từng từ theo lớp, xác suất từ làm mịn Laplace (đếm + 1)/(tổng từ lớp + cỡ từ điển). Huấn luyện đếm từ O(tổng từ mẫu), phân loại O(số từ thư mới).",
      "frames": [
       {
        "caption": "trung và phi chỉ xuất hiện phía thư rác; ngay xuất hiện cả hai phía.",
        "head": [
         "Từ",
         "Trong thư rác (6 từ)",
         "Trong thư thật (6 từ)"
        ],
        "hi": [
         0,
         1
        ],
        "items": [
         [
          "trung",
          "2",
          "0"
         ],
         [
          "phi",
          "2",
          "0"
         ],
         [
          "ngay",
          "1",
          "1"
         ],
         [
          "hop",
          "0",
          "2"
         ]
        ],
        "label": "Hình A — Tần suất từ trong thư mẫu",
        "rows": [
         [
          "trung",
          "2",
          "0"
         ],
         [
          "phi",
          "2",
          "0"
         ],
         [
          "ngay",
          "1",
          "1"
         ],
         [
          "hop",
          "0",
          "2"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Theo thư rác mỗi từ 3/14, theo thư thật mỗi từ 1/14.",
        "hi": [
         0,
         2
        ],
        "items": [
         3,
         1,
         3,
         1
        ],
        "label": "Hình B — Xác suất làm mịn của trung và phi",
        "labels": [
         "trung|rác",
         "trung|thật",
         "phi|rác",
         "phi|thật"
        ],
        "type": "bars"
       },
       {
        "caption": "Điểm rác (3/14)² = 9/196, điểm thật (1/14)² = 1/196, tỉ lệ chín một.",
        "hi": [
         0
        ],
        "items": [
         9,
         1
        ],
        "label": "Hình C — Nhân xác suất hai từ",
        "labels": [
         "điểm rác ×196",
         "điểm thật ×196"
        ],
        "type": "bars"
       },
       {
        "caption": "Chuẩn hóa hai điểm: 9/(9+1) = 90 phần trăm thư rác.",
        "done": [
         0
        ],
        "items": [
         90,
         10
        ],
        "label": "Hình Z — Xác suất thư rác 90 phần trăm",
        "labels": [
         "rác %",
         "thật %"
        ],
        "type": "bars"
       }
      ],
      "input": "thu_moi = [trung, phi], tu_dien 8 tu",
      "output": "Điểm rác: 9/196\nĐiểm thật: 1/196\nXác suất rác: 90.0%",
      "problem": "Thư rác mẫu: [trung thuong phi], [trung phi ngay]. Thư thật mẫu: [hop lop ngay], [hop bai tap]. Phân loại thư mới [trung phi] bằng Bayes ngây thơ, làm mịn Laplace, hai lớp tiên nghiệm bằng nhau.",
      "proof": "Tiên nghiệm hai lớp bằng nhau nên so điểm tích xác suất từ: rác (3/14)² = 9/196, thật (1/14)² = 1/196. Chuẩn hóa, xác suất rác 9/(9+1) = 90 phần trăm theo giả định ngây thơ các từ độc lập trong mỗi lớp.",
      "pseudo": "HUẤN LUYỆN: đếm tần suất từ theo lớp\nPHÂN LOẠI: điểm lớp ← tiên nghiệm × tích P(từ | lớp)\nchọn lớp điểm cao hơn",
      "python": "from collections import Counter\nrac = Counter(\"trung thuong phi trung phi ngay\".split())\nthat = Counter(\"hop lop ngay hop bai tap\".split())\ntu_dien = 8\nthu_moi = [\"trung\", \"phi\"]\nđiểm_rac = 1.0\nđiểm_that = 1.0\nfor tu in thu_moi:\n    điểm_rac = điểm_rac * (rac[tu] + 1) / (6 + tu_dien)\n    điểm_that = điểm_that * (that[tu] + 1) / (6 + tu_dien)\nprint(\"Điểm rác:\", str(round(điểm_rac * 196)) + \"/196\")\nprint(\"Điểm thật:\", str(round(điểm_that * 196)) + \"/196\")\nprint(\"Xác suất rác:\", str(round(điểm_rac / (điểm_rac + điểm_that) * 100, 1)) + \"%\")",
      "scratch": "khi bấm cờ xanh\nnói [Đếm từ trong thư rác và thư thật; thư mới thuộc lớp nào cho tích xác suất từ cao hơn.]",
      "table": {
       "head": [
        "Từ",
        "P(từ | rác)",
        "P(từ | thật)"
       ],
       "rows": [
        [
         "trung",
         "(2+1)/(6+8) = 3/14",
         "(0+1)/(6+8) = 1/14"
        ],
        [
         "phi",
         "(2+1)/(6+8) = 3/14",
         "(0+1)/(6+8) = 1/14"
        ],
        [
         "Tích hai từ",
         "9/196",
         "1/196"
        ],
        [
         "Chuẩn hóa",
         "90%",
         "10%"
        ]
       ]
      },
      "variant": "Kẻ gửi thư rác chèn từ của thư thật để đánh lừa bộ lọc; bàn về cuộc đua vũ trang giữa bộ lọc và kẻ gửi, và vì sao cần huấn luyện lại liên tục."
     },
     "scenario": "Hộp thư học cách nhận diện thư rác từ ví dụ đã gắn nhãn. Thư rác mẫu chứa các từ trung, thuong, phi, ngay; thư thật chứa hop, lop, ngay, bai, tap. Thư mới chỉ có hai từ trung phi: cả hai từ xuất hiện nhiều trong thư rác, chưa từng trong thư thật. Bayes ngây thơ nhân xác suất từng từ theo mỗi lớp, làm mịn Laplace để từ chưa thấy không làm xác suất thành không, kết luận thư rác với xác suất khoảng 90 phần trăm.",
     "slug": "loc-thu-rac-bayes",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Đếm từ, xác suất và làm mịn Laplace là bài Python học máy nền tảng của Bảng A."
      },
      {
       "bang": "M1",
       "why": "Tỉ lệ chín một thành 90 phần trăm là toán xác suất và phân số ứng dụng."
      }
     ],
     "title": "Lọc thư rác Bayes — xác suất từ ngữ"
    },
    {
     "code": "8.11",
     "exercises": [
      {
       "hint": "Hai mã trông không liên quan dù chuỗi gần giống nhau; ghi lại hai mã thật từ chương trình.",
       "level": "Dễ",
       "task": "Băm SHA-256 chuỗi tên của em và chuỗi tên đổi một chữ cái, so 8 ký tự hex đầu."
      },
      {
       "hint": "Băm chuỗi nhập vào, so toàn bộ mã hex với mã cho trước, in khớp hay không.",
       "level": "Trung bình",
       "task": "Viết chương trình Python kiểm tra một chuỗi có khớp mã băm SHA-256 cho trước không."
      },
      {
       "hint": "Kẻ tấn công chỉ có dấu vân tay một chiều, không đọc được mật khẩu; phải đoán và băm thử từng mật khẩu. Muối ngẫu nhiên và hàm băm chậm làm việc đoán đắt hơn nữa.",
       "level": "Nâng cao",
       "task": "Vì sao lưu mật khẩu dạng băm an toàn hơn lưu mật khẩu gốc, dù kẻ tấn công lấy được cơ sở dữ liệu?"
      },
      {
       "hint": "Băm: vân tay một chiều 256 bit kiểm tra nguyên vẹn. Mã hóa: hai chiều có khóa giữ bí mật. Chữ số kiểm tra: vài bit phát hiện lỗi gõ đơn giản.",
       "level": "Chuyên sâu",
       "task": "So sánh băm mật mã, mã hóa có khóa 8.3, chữ số kiểm tra 8.7 theo mục đích, khả năng đảo ngược, độ dài đầu ra."
      }
     ],
     "goal": "Hiểu hàm băm mật mã SHA-256 biến dữ liệu bất kì thành dấu vân tay 256 bit cố định, đổi một ký tự là dấu vân tay thay đổi khoảng nửa số bit, và không đảo ngược được.",
     "grades": [
      5
     ],
     "links": [
      "8.3",
      "8.7",
      "3.12",
      "8.8"
     ],
     "misconception": {
      "right": "Băm là một chiều theo thiết kế: đầu vào dài tùy ý nén thành 256 bit nên vô số đầu vào chung một mã về nguyên lí, và tìm đầu vào từ mã là bài toán không khả thi với SHA-256 hiện nay. Kiểm tra mật khẩu bằng cách băm mật khẩu nhập vào rồi so mã, không giải mã mã đã lưu.",
      "wrong": "Băm mật mã là mã hóa không khóa, biết thuật toán thì giải ngược được dữ liệu gốc."
     },
     "model": "hashFingerprint",
     "predict": {
      "answer": 0,
      "explain": "Hiệu ứng thác lũ: thay đổi nhỏ ở đầu vào làm mỗi bit đầu ra lật với xác suất khoảng một nửa. ALGOVERSE và ALGOVERSF khác nhau 126 trên 256 bit.",
      "options": [
       "Khoảng nửa số bit lật ngẫu nhiên, mã trông hoàn toàn khác",
       "Chỉ một ký tự của mã thay đổi tương ứng",
       "Mã giữ nguyên nếu đổi ít"
      ],
      "q": "Đổi một ký tự trong dữ liệu, mã băm SHA-256 thay đổi thế nào?"
     },
     "sample": {
      "formula": "SHA-256 cho đầu ra cố định 256 bit với đầu vào dài tùy ý, tính nhanh theo chiều xuôi. Tìm hai đầu vào cùng mã (va chạm) cần khoảng 2^128 lần thử theo nghịch lí ngày sinh, không khả thi hiện nay.",
      "frames": [
       {
        "caption": "ALGOVERSE và ALGOVERSF khác nhau đúng một ký tự E thành F.",
        "hi": [
         8
        ],
        "items": [
         "A",
         "L",
         "G",
         "O",
         "V",
         "E",
         "R",
         "S",
         "E/F"
        ],
        "label": "Hình A — Hai chuỗi chỉ khác chữ cuối",
        "type": "array"
       },
       {
        "caption": "16 ký tự hex đầu của dấu vân tay 256 bit: 212d5dd1e98f5a2b.",
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "2",
         "1",
         "2",
         "d",
         "5",
         "d",
         "d",
         "1",
         "e",
         "9",
         "8",
         "f",
         "5",
         "a",
         "2",
         "b"
        ],
        "label": "Hình B — Mã băm của ALGOVERSE",
        "type": "array"
       },
       {
        "caption": "75bd83a00852cc76: không dấu vết nào cho thấy hai chuỗi gần giống nhau.",
        "hi": [
         0,
         1,
         2,
         3
        ],
        "items": [
         "7",
         "5",
         "b",
         "d",
         "8",
         "3",
         "a",
         "0",
         "0",
         "8",
         "5",
         "2",
         "c",
         "c",
         "7",
         "6"
        ],
        "label": "Hình C — Mã băm của ALGOVERSF trông hoàn toàn khác",
        "type": "array"
       },
       {
        "caption": "Gần một nửa số bit lật, đúng hiệu ứng thác lũ của hàm băm tốt.",
        "hi": [
         0
        ],
        "items": [
         126,
         130
        ],
        "label": "Hình Z — Khác nhau 126 trên 256 bit",
        "labels": [
         "bit khác",
         "bit giống"
        ],
        "type": "bars"
       }
      ],
      "input": "s1 = ALGOVERSE, s2 = ALGOVERSF",
      "output": "ALGOVERSE: 212d5dd1e98f5a2b...\nALGOVERSF: 75bd83a00852cc76...\nSố bit khác nhau: 126 trên 256",
      "problem": "Băm SHA-256 hai chuỗi ALGOVERSE và ALGOVERSF, so 16 ký tự hex đầu và đếm số bit khác nhau.",
      "proof": "Chương trình băm thật cho hai mã trên và đếm 126 bit khác nhau, kiểm chứng hiệu ứng thác lũ trên ví dụ cụ thể. Tính một chiều và kháng va chạm là tính chất thiết kế đã được kiểm chứng rộng rãi của SHA-256, không phải điều ví dụ này tự chứng minh.",
      "pseudo": "mã băm ← SHA-256(dữ liệu)  (256 bit, một chiều)\nkiểm tra nguyên vẹn: băm lại và so mã\nkhông có phép giải ngược từ mã về dữ liệu",
      "python": "import hashlib\nh1 = hashlib.sha256(\"ALGOVERSE\".encode()).hexdigest()\nh2 = hashlib.sha256(\"ALGOVERSF\".encode()).hexdigest()\nprint(\"ALGOVERSE:\", h1[:16] + \"...\")\nprint(\"ALGOVERSF:\", h2[:16] + \"...\")\nkhac = bin(int(h1, 16) ^ int(h2, 16)).count(\"1\")\nprint(\"Số bit khác nhau:\", khac, \"trên 256\")",
      "scratch": "khi bấm cờ xanh\nnói [Băm biến dữ liệu thành dấu vân tay cố định; đổi một ký tự là dấu vân tay thay đổi khoảng nửa số bit.]",
      "table": {
       "head": [
        "Chuỗi",
        "16 ký tự hex đầu của SHA-256",
        "Ghi chú"
       ],
       "rows": [
        [
         "ALGOVERSE",
         "212d5dd1e98f5a2b",
         "Chuỗi gốc"
        ],
        [
         "ALGOVERSF",
         "75bd83a00852cc76",
         "Đổi một ký tự cuối"
        ],
        [
         "algoverse",
         "a5a8a7d0a2600670",
         "Đổi hoa thường cũng khác hẳn"
        ],
        [
         "So sánh",
         "126/256 bit khác",
         "Hiệu ứng thác lũ"
        ]
       ]
      },
      "variant": "Kiểm tra tệp tải về bằng mã băm công bố, lưu mật khẩu dạng băm có muối; phân biệt rõ với mã hóa hai chiều 8.3 và chữ số kiểm tra 8.7."
     },
     "scenario": "Tải một tệp về, trang web công bố mã băm SHA-256 của tệp gốc. Em băm tệp đã tải, so hai mã: khớp thì tệp nguyên vẹn, lệch một ký tự là mã khác hẳn. Chuỗi ALGOVERSE băm thành 212d5dd1...; đổi chữ cuối thành ALGOVERSF, mã thành 75bd83a0..., khác nhau 126 trong 256 bit. Khác mã hóa 8.3 có khóa giải ngược, băm là một chiều: từ dấu vân tay không khôi phục được dữ liệu gốc.",
     "slug": "bam-mat-ma",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "hashlib SHA-256 và đếm bit khác nhau bằng XOR là bài Python bảo mật nền tảng."
      },
      {
       "bang": "M1",
       "why": "Một nửa của 256 bit và nghịch lí ngày sinh là xác suất trong mật mã."
      }
     ],
     "title": "Băm mật mã — dấu vân tay một chiều"
    },
    {
     "code": "8.12",
     "exercises": [
      {
       "hint": "Hỏi quả có đỏ không: có thì táo, không thì cam, đúng toàn bộ mẫu.",
       "level": "Dễ",
       "task": "Dữ liệu: mọi quả đỏ đều là táo, mọi quả vàng đều là cam trong mẫu. Cây quyết định một câu hỏi là gì?"
      },
      {
       "hint": "Mã hóa cây bằng if lồng nhau theo câu hỏi đã chọn; đếm dự đoán đúng trên dữ liệu mẫu.",
       "level": "Trung bình",
       "task": "Viết chương trình Python cây quyết định hai câu hỏi tự thiết kế phân loại một tập mẫu nhỏ, in độ đúng trên mẫu."
      },
      {
       "hint": "Nhánh nắng cần câu hỏi thêm về sân ngập. Thêm câu hỏi cho một ngoại lệ duy nhất có thể là quá khớp nếu ngập nước hiếm khi quyết định thật.",
       "level": "Nâng cao",
       "task": "Một buổi nắng nhưng sân ngập nước nên không đá, cây bài mẫu dự đoán sai. Thêm dữ liệu này vào, cây cần thay đổi thế nào và rủi ro quá khớp ở đâu?"
      },
      {
       "hint": "Cây cho luật có-không dễ đọc, hợp dữ liệu bảng ít mẫu. Bayes cho xác suất, hợp văn bản nhiều từ. Cả hai đều học từ ví dụ gắn nhãn.",
       "level": "Chuyên sâu",
       "task": "So sánh cây quyết định với Bayes ngây thơ 8.10 về khả năng giải thích và dữ liệu cần thiết."
      }
     ],
     "goal": "Học một cây câu hỏi có-không từ dữ liệu mẫu để phân loại trường hợp mới, mỗi nút chia dữ liệu sao cho các nhóm con thuần nhất nhất.",
     "grades": [
      4,
      5
     ],
     "links": [
      "8.10",
      "8.6",
      "8.1",
      "4.1"
     ],
     "misconception": {
      "right": "Cây quá sâu học thuộc từng trường hợp mẫu kể cả ngoại lệ ngẫu nhiên, gọi là quá khớp, và dự đoán dữ liệu mới kém. Cắt tỉa cây và kiểm chứng trên dữ liệu chưa học giữ cây tổng quát.",
      "wrong": "Cây quyết định càng sâu càng chính xác vì học được nhiều chi tiết dữ liệu mẫu hơn."
     },
     "model": "decisionTree",
     "predict": {
      "answer": 0,
      "explain": "Câu hỏi mưa chia dữ liệu thành hai nhóm thuần nhất hoàn toàn: mưa toàn không đá, nắng toàn đá. Đó là cách chia tốt nhất có thể.",
      "options": [
       "Trời có mưa không?",
       "Gió có mạnh không?",
       "Hôm nay thứ mấy?"
      ],
      "q": "Dữ liệu mẫu: mọi buổi mưa đều không đá bóng, mọi buổi nắng đều đá. Câu hỏi gốc tốt nhất của cây là gì?"
     },
     "sample": {
      "formula": "Học cây chọn câu hỏi chia giảm độ lẫn lộn nhất tại mỗi nút, đệ quy tới khi nhóm thuần nhất hoặc đạt độ sâu tối đa. Dự đoán đi theo cây O(độ sâu). Bài mẫu cây sâu 1, đúng 8/8 mẫu.",
      "frames": [
       {
        "caption": "Bốn buổi mưa đều không đá, bốn buổi nắng đều đá, gió không quyết định.",
        "head": [
         "Trời",
         "Gió",
         "Đá bóng?"
        ],
        "hi": [
         0,
         4
        ],
        "items": [
         [
          "Mưa",
          "Mạnh",
          "Không"
         ],
         [
          "Mưa",
          "Nhẹ",
          "Không"
         ],
         [
          "Mưa",
          "Mạnh",
          "Không"
         ],
         [
          "Mưa",
          "Nhẹ",
          "Không"
         ],
         [
          "Nắng",
          "Mạnh",
          "Có"
         ],
         [
          "Nắng",
          "Nhẹ",
          "Có"
         ],
         [
          "Nắng",
          "Mạnh",
          "Có"
         ],
         [
          "Nắng",
          "Nhẹ",
          "Có"
         ]
        ],
        "label": "Hình A — Tám buổi chiều đã ghi lại",
        "rows": [
         [
          "Mưa",
          "Mạnh",
          "Không"
         ],
         [
          "Mưa",
          "Nhẹ",
          "Không"
         ],
         [
          "Mưa",
          "Mạnh",
          "Không"
         ],
         [
          "Mưa",
          "Nhẹ",
          "Không"
         ],
         [
          "Nắng",
          "Mạnh",
          "Có"
         ],
         [
          "Nắng",
          "Nhẹ",
          "Có"
         ],
         [
          "Nắng",
          "Mạnh",
          "Có"
         ],
         [
          "Nắng",
          "Nhẹ",
          "Có"
         ]
        ],
        "type": "table"
       },
       {
        "caption": "Chia theo mưa cho hai nhóm thuần nhất; chia theo gió cho hai nhóm lẫn lộn.",
        "done": [
         1,
         2
        ],
        "edges": [
         [
          "goc",
          "khong",
          "có"
         ],
         [
          "goc",
          "da",
          "không"
         ]
        ],
        "hi": [
         0
        ],
        "label": "Hình B — Câu hỏi gốc: trời có mưa không",
        "nodes": [
         {
          "id": "goc",
          "label": "Mưa?",
          "w": 110,
          "x": 310,
          "y": 55
         },
         {
          "id": "khong",
          "label": "Không đá (4)",
          "w": 150,
          "x": 170,
          "y": 180
         },
         {
          "id": "da",
          "label": "Đá (4)",
          "w": 120,
          "x": 450,
          "y": 180
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Trả lời không mưa, đi nhánh phải tới lá Đá; gió không cần hỏi.",
        "edges": [
         [
          "goc",
          "khong",
          "có"
         ],
         [
          "goc",
          "da",
          "không"
         ]
        ],
        "hi": [
         2
        ],
        "label": "Hình C — Dự đoán buổi nắng gió mạnh",
        "nodes": [
         {
          "id": "goc",
          "label": "Mưa?",
          "w": 110,
          "x": 310,
          "y": 55
         },
         {
          "id": "khong",
          "label": "Không đá",
          "w": 140,
          "x": 170,
          "y": 180
         },
         {
          "id": "da",
          "label": "Đá ✓",
          "w": 110,
          "x": 450,
          "y": 180
         }
        ],
        "type": "tree",
        "viewBox": "0 0 620 360"
       },
       {
        "caption": "Cây đơn giản nhất phân loại hoàn hảo dữ liệu mẫu và dễ giải thích.",
        "done": [
         0
        ],
        "items": [
         8,
         8
        ],
        "label": "Hình Z — Đúng 8 trên 8 mẫu, cây chỉ sâu một",
        "labels": [
         "đúng",
         "tổng mẫu"
        ],
        "type": "bars"
       }
      ],
      "input": "8 mau: mua -> khong da (4), nang -> da (4)",
      "output": "Cây quyết định: mưa? Có -> Không đá; Không -> Đá\nDự đoán nắng gió mạnh: Da\nĐúng trên mẫu: 8/8",
      "problem": "Tám buổi chiều: mưa/gió mạnh/không đá; mưa/gió nhẹ/không đá; mưa/gió mạnh/không đá; mưa/gió nhẹ/không đá; nắng/gió mạnh/đá; nắng/gió nhẹ/đá; nắng/gió mạnh/đá; nắng/gió nhẹ/đá. Học cây quyết định và dự đoán buổi nắng gió mạnh.",
      "proof": "Chia theo mưa tạo hai nhóm thuần nhất: bốn buổi mưa toàn không đá, bốn buổi nắng toàn đá, nên cây một câu hỏi phân loại đúng mọi mẫu và không cây nào đơn giản hơn mà đúng được vì hai lớp đều xuất hiện. Buổi nắng gió mạnh đi nhánh không mưa tới lá Đá.",
      "pseudo": "HỌC(nút, dữ liệu):\n    NẾU dữ liệu thuần một lớp: lá kết luận lớp đó\n    chọn câu hỏi chia giảm lẫn lộn nhất\n    HỌC đệ quy hai nhóm con\nDỰ ĐOÁN: trả lời câu hỏi dọc cây tới lá",
      "python": "mau = [(\"mua\", \"manh\", \"khong\"), (\"mua\", \"nhe\", \"khong\"),\n       (\"mua\", \"manh\", \"khong\"), (\"mua\", \"nhe\", \"khong\"),\n       (\"nang\", \"manh\", \"da\"), (\"nang\", \"nhe\", \"da\"),\n       (\"nang\", \"manh\", \"da\"), (\"nang\", \"nhe\", \"da\")]\ndef du_doan(troi, gio):\n    return \"khong\" if troi == \"mua\" else \"da\"\ndung = sum(1 for troi, gio, ket_qua in mau if du_doan(troi, gio) == ket_qua)\nprint(\"Cây quyết định: mưa? Có -> Không đá; Không -> Đá\")\nprint(\"Dự đoán nắng gió mạnh:\", \"Da\" if du_doan(\"nang\", \"manh\") == \"da\" else \"Không đá\")\nprint(\"Đúng trên mẫu:\", str(dung) + \"/\" + str(len(mau)))",
      "scratch": "khi bấm cờ xanh\nnói [Hỏi câu chia dữ liệu thành nhóm thuần nhất nhất, lặp lại đệ quy; dự đoán là đi theo cây tới lá.]",
      "table": {
       "head": [
        "Câu hỏi chia ứng viên",
        "Nhóm con thu được",
        "Độ thuần nhất"
       ],
       "rows": [
        [
         "Trời mưa?",
         "Mưa: 4 không đá · Nắng: 4 đá",
         "Thuần nhất hoàn toàn"
        ],
        [
         "Gió mạnh?",
         "Mạnh: 2 không, 2 đá · Nhẹ: 2 không, 2 đá",
         "Lẫn lộn hoàn toàn"
        ],
        [
         "Chọn",
         "Trời mưa?",
         "Giảm lẫn lộn tối đa"
        ]
       ]
      },
      "variant": "Phân loại trái cây theo màu, kích thước, vỏ; bàn về quá khớp khi cây học thuộc từng mẫu và cách kiểm chứng bằng dữ liệu giữ lại."
     },
     "scenario": "Lớp ghi lại tám buổi chiều: trời mưa hay nắng, gió mạnh hay nhẹ, và có đá bóng hay không. Cây quyết định học câu hỏi chia tốt nhất trước: trời mưa thì không đá, bất kể gió; trời nắng thì đá. Một câu hỏi duy nhất phân loại đúng cả tám buổi mẫu. Trường hợp mới chỉ cần đi theo cây trả lời các câu hỏi tới lá kết luận. Cây quá sâu học thuộc cả nhiễu của dữ liệu mẫu, gọi là quá khớp, dự đoán buổi mới kém đi.",
     "slug": "cay-quyet-dinh",
     "status": "sau",
     "tht": [
      {
       "bang": "A",
       "why": "Cây if lồng nhau học từ mẫu và đo độ đúng là bài Python học máy nền tảng."
      },
      {
       "bang": "M1",
       "why": "Chia nhóm thuần nhất và quá khớp là tư duy phân loại, tổng quát hóa."
      }
     ],
     "title": "Cây quyết định — chia nhóm bằng câu hỏi"
    }
   ],
   "slug": "thuat-toan-quanh-ta",
   "status": "sau",
   "tag": "Thuật toán trong đời sống số"
  }
 ],
 "entries": [
  {
   "desc": "Đi theo điều mình tò mò, xem thuật toán chạy thật từ hình A đến hình Z.",
   "icon": "flask",
   "id": "kham-pha",
   "target": "root",
   "title": "Em muốn khám phá"
  },
  {
   "desc": "Đua thuật toán, tối ưu chiến lược và giải bài tư duy khó dần.",
   "icon": "bolt",
   "id": "thu-thach",
   "target": "2.6",
   "title": "Em muốn thử thách"
  },
  {
   "desc": "Tự bồi dưỡng thuật toán, lấy bài mẫu A → Z minh họa cho lớp và đội Tin học trẻ.",
   "icon": "book",
   "id": "giao-vien",
   "target": "1.3",
   "title": "Thầy cô muốn tìm hiểu"
  },
  {
   "desc": "Tìm đúng thuật toán, công thức và code mẫu khi đang giải bài.",
   "icon": "search",
   "id": "tra-cuu",
   "target": "3.2",
   "title": "Tra cứu thuật toán nhanh"
  }
 ],
 "orbits": [
  {
   "audience": "Người mới bắt đầu",
   "focus": "Bước đi, rẽ nhánh, vòng lặp, biến và hàm: ít chữ, hình lớn, kết quả hiện rõ.",
   "id": 1,
   "name": "Khởi hành",
   "steps": [
    "1.1",
    "1.2",
    "1.3",
    "1.4",
    "1.5",
    "3.1",
    "1.7",
    "7.7"
   ],
   "time": "5–10 phút mỗi nút"
  },
  {
   "audience": "Người đã quen code",
   "focus": "Chạy tay từng bước sắp xếp và tìm kiếm, đếm bước thật, so sánh các cách giải cùng một bài.",
   "id": 2,
   "name": "Vận hành",
   "steps": [
    "2.1",
    "2.2",
    "2.3",
    "3.1",
    "3.2",
    "1.6",
    "2.7",
    "3.7"
   ],
   "time": "10–15 phút mỗi nút"
  },
  {
   "audience": "Kỹ sư thuật toán tập sự",
   "focus": "Đua thuật toán, chia để trị, bảng băm, cây tìm kiếm: hiểu chi phí lớn lên theo dữ liệu.",
   "id": 3,
   "name": "Tối ưu",
   "steps": [
    "2.4",
    "2.5",
    "2.6",
    "3.3",
    "4.4",
    "6.6",
    "6.7",
    "8.7"
   ],
   "time": "10–20 phút mỗi nút"
  },
  {
   "audience": "Đội Tin học trẻ A · M1 · D1",
   "focus": "Chứng minh công thức, thiết kế bài toán mới, chọn thuật toán cho dữ liệu thật và dạy lại người khác.",
   "id": 4,
   "name": "Kiến trúc sư thuật toán",
   "steps": [
    "4.2",
    "5.4",
    "5.5",
    "6.3",
    "6.5",
    "8.6",
    "4.7",
    "5.7"
   ],
   "time": "15–30 phút mỗi nút"
  }
 ]
};
