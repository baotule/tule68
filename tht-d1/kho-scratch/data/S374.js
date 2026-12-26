makeLesson("S374", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        1
      ],
      [
        "set",
        "B",
        2
      ],
      [
        "set",
        "C",
        2
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          3,
          [
            "var",
            "A"
          ]
        ]
      ],
      [
        "set",
        "B",
        [
          "-",
          3,
          [
            "var",
            "B"
          ]
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "-",
          3,
          [
            "var",
            "B"
          ]
        ]
      ],
      [
        "set",
        "C",
        [
          "-",
          3,
          [
            "var",
            "C"
          ]
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      2,
      [
        "receive",
        "Hiện"
      ],
      [
        "wear",
        [
          "var",
          "A"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "wear",
        [
          "var",
          "B"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Hiện"
      ],
      [
        "wear",
        [
          "var",
          "C"
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "Đều",
        [
          "×",
          [
            "=",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ],
          [
            "=",
            [
              "var",
              "B"
            ],
            [
              "var",
              "C"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "C",
    "Đều"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "C",
        [
          "var",
          "C"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 1,
    "B": 1,
    "C": 1,
    "Đều": 1,
    "thirdWear": 1,
    "fourthWear": 1,
    "fifthWear": 1
  },
  "hint": "Thử lưới lớn:Thêm ô thứ tư và một cặp đảo nữa.",
  "positions": [
    [
      -175,
      -120
    ],
    [
      165,
      -115
    ],
    [
      -115,
      10
    ],
    [
      0,
      10
    ],
    [
      115,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    75,
    75,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba ô bắt đầu đỏ, xanh, xanh. Bấm ô A đảo màu A và B. Bấm ô C đảo B và C. Ô B chỉ hiển thị. Khi ba ô cùng màu, Đều=1. Cờ xanh đặt lại.",
    "call": "Bảng báo đồng màu, gợi ý thử lưới lớn hơn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          }
        ],
        "expect": {
          "A": 1,
          "B": 1,
          "C": 1,
          "Đều": 1,
          "thirdWear": 1,
          "fourthWear": 1,
          "fifthWear": 1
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
          "A": 2,
          "B": 1,
          "C": 2,
          "Đều": 0,
          "thirdWear": 2,
          "fourthWear": 1,
          "fifthWear": 2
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
            "actor": 4
          }
        ],
        "expect": {
          "A": 1,
          "B": 1,
          "C": 1,
          "Đều": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "A": 2,
          "B": 2,
          "C": 1,
          "Đều": 0
        }
      }
    ]
  }
});
