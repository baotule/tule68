makeLesson("S415", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      1,
      [
        "receive",
        "Kiểm"
      ],
      [
        "either",
        [
          "=",
          [
            "ofX",
            "costume #",
            "Bảng dây"
          ],
          3
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "SÁNG ✓"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ],
          [
            "say",
            "TẮT"
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "ofX",
          "costume #",
          "Bảng dây"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdWear": 3,
    "otherWear": 2,
    "say": "SÁNG ✓"
  },
  "hint": "Ba đoạn:Thêm trạng thái hở thứ ba.",
  "positions": [
    [
      -175,
      -125
    ],
    [
      0,
      75
    ],
    [
      0,
      -25
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    85,
    100
  ],
  "layers": [
    3,
    4,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Mô hình mạch an toàn trên màn hình. Bấm bảng dây lần lượt đóng bên trái, đóng bên phải, rồi ngắt cả hai. Chỉ trạng thái thứ ba là kín, bóng báo SÁNG. Cờ xanh đưa về trạng thái hở.",
    "call": "Chỗ hở cuối cùng sáng dấu kiểm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdWear": 3,
          "otherWear": 2,
          "say": "SÁNG ✓"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdWear": 2,
          "otherWear": 1,
          "say": "TẮT"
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
            "actor": 2
          }
        ],
        "expect": {
          "thirdWear": 1,
          "otherWear": 1,
          "say": "TẮT"
        }
      }
    ]
  }
});
