makeLesson("S318", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Gợi ý",
        1
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Gợi ý",
        [
          "-",
          3,
          [
            "var",
            "Gợi ý"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "nextCostume"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Gợi ý"
          ],
          [
            "ofX",
            "costume #",
            "Sách bìa"
          ]
        ],
        [
          [
            "say",
            "Đúng bìa!"
          ]
        ],
        [
          [
            "say",
            "Chưa khớp"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Gợi ý"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Gợi ý"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gợi ý": 2,
    "thirdWear": 2,
    "say": "Đúng bìa!"
  },
  "hint": "Thêm bìa:Thử gợi ý Mặt trời và bìa thứ tư.",
  "positions": [
    [
      -155,
      -60
    ],
    [
      150,
      -105
    ],
    [
      0,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cú chọn gợi ý 1 Cây hoặc 2 Cá (xem biến Gợi ý); bìa 3 Sao là bìa nhiễu. Chạm Sách đổi bìa; bấm Bạn nhỏ để kiểm tra bìa đúng đề tài. Ba bìa có số và hình khác nhau.",
    "call": "Trang đầu giải thích mối liên hệ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gợi ý": 2,
          "thirdWear": 2,
          "say": "Đúng bìa!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gợi ý": 2,
          "thirdWear": 1,
          "say": "Chưa khớp"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gợi ý": 1,
          "thirdWear": 3,
          "say": "Chưa khớp"
        }
      }
    ]
  }
});
