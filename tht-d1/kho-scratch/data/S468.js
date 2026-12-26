makeLesson("S468", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Có",
        3
      ],
      [
        "wear",
        "Một"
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
        "nextCostume"
      ],
      [
        "set",
        "Có",
        [
          "item",
          [
            "costume",
            "number"
          ],
          "Số"
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "Thiếu",
        [
          "-",
          10,
          [
            "var",
            "Có"
          ]
        ]
      ],
      [
        "wear",
        [
          "var",
          "Thiếu"
        ]
      ]
    ]
  ],
  "vars": [
    "Có",
    "Thiếu"
  ],
  "lists": {
    "Số": [
      3,
      6,
      8
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Thiếu",
        [
          "var",
          "Có"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Có": 6,
    "Thiếu": 4,
    "fourthWear": 4
  },
  "hint": "Tổng 12:Vẽ tấm bù mới và đổi tổng.",
  "positions": [
    [
      -175,
      -115
    ],
    [
      175,
      -115
    ],
    [
      -110,
      10
    ],
    [
      90,
      25
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    29,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Tấm ghép cần 10 chấm. Bấm tấm chấm bên trái đổi số đã có 3/6/8; bấm Cáo tính Thiếu = 10 - Có, tấm bên phải hiện đúng số chấm cần bù. Đổi và kiểm lại.",
    "call": "Hoàn chỉnh hình kèm phép trừ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Có": 6,
          "Thiếu": 4,
          "fourthWear": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Có": 3,
          "Thiếu": 7,
          "fourthWear": 7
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
          }
        ],
        "expect": {
          "Có": 8,
          "Thiếu": 2,
          "fourthWear": 2
        }
      }
    ]
  }
});
