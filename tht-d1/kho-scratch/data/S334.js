makeLesson("S334", {
  "scripts": [
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          0
        ],
        [
          [
            "set",
            "Lượt",
            1
          ],
          [
            "send",
            "Tráo"
          ],
          [
            "set",
            "Lượt",
            2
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
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Kết quả",
        "Chờ"
      ],
      [
        "go",
        -110,
        30
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        0,
        30
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        110,
        30
      ]
    ],
    [
      2,
      [
        "receive",
        "Tráo"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "glide",
        0.45,
        0,
        30
      ],
      [
        "glide",
        0.45,
        110,
        30
      ],
      [
        "wait",
        0.45
      ]
    ],
    [
      3,
      [
        "receive",
        "Tráo"
      ],
      [
        "glide",
        0.45,
        -110,
        30
      ],
      [
        "wait",
        0.45
      ],
      [
        "glide",
        0.45,
        0,
        30
      ]
    ],
    [
      4,
      [
        "receive",
        "Tráo"
      ],
      [
        "wait",
        0.45
      ],
      [
        "glide",
        0.45,
        0,
        30
      ],
      [
        "glide",
        0.45,
        -110,
        30
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          2
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "set",
            "Kết quả",
            "Đúng"
          ],
          [
            "say",
            "1 → 2 → 3 → 3"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          2
        ],
        [
          [
            "set",
            "Kết quả",
            "Sai"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          2
        ],
        [
          [
            "set",
            "Kết quả",
            "Sai"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lượt",
    "Kết quả"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        4
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        0.45,
        -110,
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 2,
    "Kết quả": "Đúng",
    "thirdX": 110,
    "fourthX": 0,
    "fifthX": -110,
    "thirdWear": 2,
    "say": "1 → 2 → 3 → 3"
  },
  "hint": "Tráo khác:Đổi thứ tự ba lần tráo và đường đi.",
  "positions": [
    [
      -165,
      -110
    ],
    [
      165,
      -110
    ],
    [
      -110,
      30
    ],
    [
      0,
      30
    ],
    [
      110,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    4,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Sách có dấu sao đứng ở vị trí 1. Bấm Cú: cả ba sách đóng dấu, tráo lần lượt 1↔2, 2↔3, 1↔2. Nhìn cuốn cần tìm; chờ Lượt=2 rồi bấm sách chọn. Cuốn đúng mở lại dấu sao và chiếu đường đi bằng lời; sai báo thử cờ xanh.",
    "call": "Chiếu lại đường đi của cuốn cần tìm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lượt": 2,
          "Kết quả": "Đúng",
          "thirdX": 110,
          "fourthX": 0,
          "fifthX": -110,
          "thirdWear": 2,
          "say": "1 → 2 → 3 → 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Lượt": 2,
          "Kết quả": "Sai",
          "thirdWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lượt": 2,
          "Kết quả": "Đúng",
          "thirdWear": 2
        }
      }
    ]
  },
  "printCompact": true
});
